#!/usr/bin/env python3
import os
import sys
import subprocess
import time
import inquirer
from yaspin import yaspin

def to_pascal_case(name: str) -> str:
    return ''.join(word.capitalize() for word in name.split('_'))

TEMPLATE_FILES = {
    "module": lambda name, Name, NAME: f"""import {{ Module }} from '@nestjs/common';
import {{ TypeOrmModule }} from '@nestjs/typeorm';
import {{ {Name} }} from './domain/{name}.entity';
import {{ {Name}Controller }} from './infrastructure/api/controllers/{name}.controller';
import {{ {Name}Service }} from './application/{name}.service';
import {{ {Name}RepositoryImpl }} from './infrastructure/repository/{name}.repository.impl';

@Module({{
  imports: [TypeOrmModule.forFeature([{Name}])],
  controllers: [{Name}Controller],
  providers: [
    {Name}Service,
    {{
      provide: '{NAME}REPOSITORY',
      useClass: {Name}RepositoryImpl,
    }},
  ],
  exports: [{Name}Service],
}})
export class {Name}Module {{}}
""",
    "service": lambda name, Name, NAME: f"""import {{ Inject, Injectable }} from '@nestjs/common';
import {{ I{Name}Repository }} from '../domain/interface/{name}.repository';
import {{ ApiResponse }} from 'src/shared/response/api-response';
import {{ CustomException }} from 'src/shared/exceptions/custom-exception';
import {{ Create{Name}Dto }} from '../infrastructure/api/dto/create-{name}.dto';
import {{ Update{Name}Dto }} from '../infrastructure/api/dto/update-{name}.dto';

@Injectable()
export class {Name}Service {{
    constructor(@Inject('{NAME}REPOSITORY') private readonly {name}Repository: I{Name}Repository) {{}}

    async findAll(): Promise<ApiResponse> {{
        const {name}s = await this.{name}Repository.findAll();
        return new ApiResponse(200, {name}s);
    }}

    async findById(id: string): Promise<ApiResponse> {{
        const {name} = await this.{name}Repository.findById(id);
        return new ApiResponse(200, {name});
    }}

    async create({name}: Create{Name}Dto): Promise<ApiResponse> {{
        await this.{name}Repository.create({name});
        return new ApiResponse(201, '{Name} created successfully');
    }}

    async update(id: string, {name}: Update{Name}Dto): Promise<ApiResponse> {{
        throw new CustomException('{Name} not found', 404);
    }}
}}
""",

    "entity": lambda name, Name, NAME: f"""import {{ BeforeInsert, Column, Entity, PrimaryColumn }} from 'typeorm';
import {{ v4 as uuidv4 }} from 'uuid';

@Entity()
export class {Name} {{
    @PrimaryColumn({{ type: 'uuid' }})
    id: string;

    @Column({{ type: 'boolean', default: true }})
    active: boolean;

    @Column({{ default: () => 'CURRENT_TIMESTAMP', name: 'created_at' }})
    createdAt: Date;

    @Column({{
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
        name: 'updated_at',
    }})
    updatedAt: Date;

    @BeforeInsert()
    generateId() {{
        if (!this.id) {{
            this.id = uuidv4();
        }}
    }}
}}
""",

    "repository_interface": lambda name, Name, NAME: f"""import {{ {Name} }} from '../{name}.entity';
import {{ Create{Name}Dto }} from '../../infrastructure/api/dto/create-{name}.dto';
import {{ Update{Name}Dto }} from '../../infrastructure/api/dto/update-{name}.dto';

export interface I{Name}Repository {{
    findAll(): Promise<{Name}[]>;
    findById(id: string): Promise<{Name}>;
    create({name}: Create{Name}Dto): Promise<void>;
    update(id: string, {name}: Update{Name}Dto): Promise<void>;
    delete(id: string): Promise<void>;
}}
""",

    "controller": lambda name, Name, NAME: f"""import {{ Controller, Get, Post, Put, Delete, Body, Param }} from '@nestjs/common';
import {{ {Name}Service }} from '../../../application/{name}.service';
import {{ Create{Name}Dto }} from '../dto/create-{name}.dto';
import {{ Update{Name}Dto }} from '../dto/update-{name}.dto';
import {{ ApiResponse }} from 'src/shared/response/api-response';

@Controller('{name}')
export class {Name}Controller {{
    constructor(private readonly {name}Service: {Name}Service) {{}}

    @Get()
    async findAll(): Promise<ApiResponse> {{
        return await this.{name}Service.findAll();
    }}

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {{
        return await this.{name}Service.findById(id);
    }}

    @Post()
    async create(@Body() {name}: Create{Name}Dto): Promise<ApiResponse> {{
        return await this.{name}Service.create({name});
    }}

    @Put(':id')
    async update(@Param('id') id: string, @Body() {name}: Update{Name}Dto): Promise<ApiResponse> {{
        return await this.{name}Service.update(id, {name});
    }}
}}
""",

    "create_dto": lambda name, Name, NAME: f"""export class Create{Name}Dto {{
    // Define aquí las propiedades necesarias para crear un {name}
}}
""",

    "update_dto": lambda name, Name, NAME: f"""export class Update{Name}Dto {{
    // Define aquí las propiedades que se pueden actualizar
}}
""",

    "repository_impl": lambda name, Name, NAME: f"""import {{ Injectable }} from '@nestjs/common';
import {{ I{Name}Repository }} from '../../domain/interface/{name}.repository';
import {{ {Name} }} from '../../domain/{name}.entity';
import {{ Create{Name}Dto }} from '../api/dto/create-{name}.dto';
import {{ Update{Name}Dto }} from '../api/dto/update-{name}.dto';
import {{ Repository }} from 'typeorm';
import {{ InjectRepository }} from '@nestjs/typeorm';

@Injectable()
export class {Name}RepositoryImpl implements I{Name}Repository {{
    constructor(@InjectRepository({Name}) private readonly repository: Repository<{Name}>) {{}}

    async findAll(): Promise<{Name}[]> {{}}
    async findById(id: string): Promise<{Name}> {{}}
    async create({name}: Create{Name}Dto): Promise<void> {{}}
    async update(id: string, {name}: Update{Name}Dto): Promise<void> {{}}
    async delete(id: string): Promise<void> {{}}
}}
""",
}

def get_services():
    base_services = os.path.join("src", "services")
    return [d for d in os.listdir(base_services) if os.path.isdir(os.path.join(base_services, d))]

def ask_for_main_module():
    with yaspin(text="🔍 Buscando servicios disponibles...", color="cyan") as spinner:
        time.sleep(1)
        services = get_services()
        spinner.ok("✅")
    question = [
        inquirer.List('main', message="¿En qué módulo principal deseas crear este servicio?", choices=services)
    ]
    return inquirer.prompt(question)['main']

def create_folders(base_path):
    folders = [
        os.path.join(base_path, "application"),
        os.path.join(base_path, "domain", "interface"),
        os.path.join(base_path, "infrastructure", "api", "controllers"),
        os.path.join(base_path, "infrastructure", "api", "dto"),
        os.path.join(base_path, "infrastructure", "repository"),
    ]
    for folder in folders:
        os.makedirs(folder, exist_ok=True)

def update_main_module(main_module: str, submodule: str):
    module_file = os.path.join("src", "services", main_module, f"{main_module}.module.ts")
    if not os.path.exists(module_file):
        print(f"⚠️ No se encontró el archivo {module_file}")
        return

    with open(module_file, 'r', encoding='utf-8') as f:
        content = f.read()

    import_line = f"import {{ {to_pascal_case(submodule)}Module }} from './{submodule}/{submodule}.module';"

    if import_line not in content:
        content = import_line + "\n" + content

    def inject_into_array(array_name):
        import re
        pattern = rf'({array_name}\s*:\s*\[\s*)([^]]*)'
        match = re.search(pattern, content)
        if match:
            existing = match.group(2).strip()
            if f'{to_pascal_case(submodule)}Module' not in existing:
                updated = match.group(1) + f"{existing}, {to_pascal_case(submodule)}Module"
                content_updated = re.sub(pattern, updated, content)
                return content_updated
        return content

    content = inject_into_array("imports")
    content = inject_into_array("exports")

    with open(module_file, 'w', encoding='utf-8') as f:
        f.write(content)

def write_templates(name, base_path):
    Name = to_pascal_case(name)
    NAME = name.upper()
    files = {
        f"application/{name}.service.ts": TEMPLATE_FILES["service"],
        f"domain/{name}.entity.ts": TEMPLATE_FILES["entity"],
        f"domain/interface/{name}.repository.ts": TEMPLATE_FILES["repository_interface"],
        f"infrastructure/api/controllers/{name}.controller.ts": TEMPLATE_FILES["controller"],
        f"infrastructure/api/dto/create-{name}.dto.ts": TEMPLATE_FILES["create_dto"],
        f"infrastructure/api/dto/update-{name}.dto.ts": TEMPLATE_FILES["update_dto"],
        f"infrastructure/repository/{name}.repository.impl.ts": TEMPLATE_FILES["repository_impl"],
        f"{name}.module.ts": TEMPLATE_FILES["module"]
    }
    for rel_path, template_func in files.items():
        full_path = os.path.join(base_path, rel_path)
        with open(full_path, 'w') as f:
            f.write(template_func(name, Name, NAME))

def main():
    if len(sys.argv) < 2:
        print("Uso: python new_service.py nombre_modulo [--module-main]")
        sys.exit(1)

    name = sys.argv[1].lower()
    is_main = '--module-main' in sys.argv
    main_module = name if is_main else ask_for_main_module()
    base_path = os.path.join("src", "services", main_module, name)

    if is_main:
        with yaspin(text="🚀 Generando módulo principal...", color="yellow") as spinner:
            subprocess.run(["npx", "nest", "g", "module", f"services/{name}"], shell=True)
            spinner.ok("✅")
    else:
        with yaspin(text=f"🚀 Generando submódulo '{name}' en '{main_module}'...", color="yellow") as spinner:
            subprocess.run(["npx", "nest", "g", "module", f"services/{main_module}/{name}"], shell=True)
            create_folders(base_path)
            write_templates(name, base_path)
            update_main_module(main_module, name)
            spinner.ok("✅")

    print(f"\n✅ Servicio '{name}' creado correctamente.")

if __name__ == '__main__':
    main()

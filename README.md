# FitoAcervo - Acervo de Fitoterapia

O maior acervo digital de fitoterapia do Brasil. Descubra plantas medicinais, seus benefícios, indicações, contraindicações e formas de uso.

## Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária responsiva
- **Lucide React** - Ícones modernos

## Funcionalidades

- Catálogo completo de 20+ plantas medicinais
- Busca em tempo real por nome, propriedade ou indicação
- Filtros por 10 categorias terapêuticas
- Páginas detalhadas com propriedades, indicações, contraindicações e formas de uso
- Design responsivo e moderno
- SEO otimizado com metadados dinâmicos
- Navegação intuitiva com breadcrumbs

## Como rodar

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Build de produção
npm run build

# Rodar em produção
npm start
```

## Estrutura

```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Layout principal
│   ├── globals.css           # Estilos globais
│   ├── plantas/
│   │   ├── page.tsx          # Catálogo de plantas
│   │   └── [slug]/page.tsx   # Página detalhada da planta
│   ├── categorias/page.tsx   # Categorias terapêuticas
│   └── sobre/page.tsx        # Sobre a fitoterapia
├── components/
│   ├── Header.tsx            # Cabeçalho com navegação
│   ├── Footer.tsx            # Rodapé
│   ├── PlantCard.tsx         # Card de planta
│   └── SearchBar.tsx         # Barra de busca
└── data/
    └── plantas.ts            # Base de dados de plantas
```

## Aviso Legal

As informações contidas neste site são de caráter informativo e educativo. Consulte sempre um profissional de saúde antes de utilizar qualquer planta medicinal.

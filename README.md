# Event Management API

## Требования

- Установлены Docker и Docker Compose.
- Node.js 20 (можно активировать через `.nvmrc`: `nvm use`).

## Запуск инфраструктуры

```bash
docker compose up -d
```

## Работа с миграциями и сидом

Сгенерировать миграцию на основе актуальных сущностей:

```bash
yarn migration:generate
```

Применить накопившиеся миграции:

```bash
yarn migration:run
```

Заполнить базу тестовыми данными (пользователи, события и т.д.):

```bash
yarn seed
```

## Установка зависимостей и запуск API

```bash
yarn install
yarn start:dev
```

Документация Swagger: http://localhost:3000/api/docs

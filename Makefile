setup:
	docker compose -f docker-compose.dev.yml build --pull

build: setup
	docker compose -f docker-compose.dev.yml run --rm builder npm run build

dev: setup
	docker compose -f docker-compose.dev.yml run --rm --service-ports builder npm run dev -- --host 0.0.0.0

local: build
	docker compose up

up:
	docker compose -f docker-compose.yml -f docker-compose.production.yml up -d

down:
	docker compose -f docker-compose.yml -f docker-compose.production.yml down

.PHONY: setup build dev local up down

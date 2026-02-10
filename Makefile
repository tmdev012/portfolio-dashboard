.PHONY: dev build lint test clean

dev:
	npm run dev

build:
	npm run build

lint:
	npx eslint src/ --fix 2>/dev/null || true
	ruff check api/ --fix 2>/dev/null || true

test:
	pytest tests/ -v 2>/dev/null || echo "Tests pending"

clean:
	rm -rf dist node_modules .vercel

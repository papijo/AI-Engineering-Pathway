APP_DIR := lesson tracker
PORT ?= 3300
export PORT

.PHONY: run run-once build-maths help

## run: start the tracker with auto-restart when server.js or build-maths.js changes
run:
	cd "$(APP_DIR)" && npm start

## run-once: start the tracker without auto-restart
run-once:
	cd "$(APP_DIR)" && npm run start:once

## build-maths: regenerate maths.html from build-maths.js
build-maths:
	cd "$(APP_DIR)" && node build-maths.js

help:
	@echo make run            - start the tracker at http://localhost:$(PORT) with auto-restart
	@echo make run-once       - start it without auto-restart
	@echo make run PORT=4000  - start it on a different port
	@echo make build-maths    - rebuild maths.html

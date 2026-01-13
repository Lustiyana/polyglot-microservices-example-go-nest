.PHONY: install proto build run clean

# Install dependencies
install:
	go mod download
	go install google.golang.org/protobuf/cmd/protoc-gen-go@latest
	go install google.golang.org/grpc/cmd/protoc-gen-go-grpc@latest

# Generate proto files
proto:
	protoc --go_out=. --go-grpc_out=. proto/product.proto

# Build binary
build:
	go build -o bin/server cmd/server/main.go

# Run service
run:
	go run cmd/server/main.go

# Clean build files
clean:
	rm -rf bin/
	go clean -cache

# Setup everything (after fresh clone)
setup: install proto
	@echo "Setup complete! Run 'make run' to start the service"
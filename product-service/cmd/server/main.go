package main

import (
	"fmt"
	"log"
	"net"

	"product-service/internal/service"
	pb "product-service/proto"

	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

func main() {
	// Create listener
	lis, err := net.Listen("tcp", ":5002")
	if err != nil {
		log.Fatalf("Failed to listen: %v", err)
	}

	// Create gRPC server
	grpcServer := grpc.NewServer()

	// Register service
	pb.RegisterProductServiceServer(grpcServer, service.NewProductServer())

	// Register reflection service (useful for tools like grpcurl)
	reflection.Register(grpcServer)

	fmt.Println("Product Service is running on port 5002")

	// Start serving
	if err := grpcServer.Serve(lis); err != nil {
		log.Fatalf("Failed to serve: %v", err)
	}
}

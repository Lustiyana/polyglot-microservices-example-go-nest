package service

import (
	"context"
	"fmt"
	"sync"
	"time"

	pb "product-service/proto"

	"github.com/google/uuid"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type ProductServer struct {
	pb.UnimplementedProductServiceServer
	products map[string]*pb.Product
	mu       sync.RWMutex
}

func NewProductServer() *ProductServer {
	server := &ProductServer{
		products: make(map[string]*pb.Product),
	}
	server.seedData()
	return server
}

func (s *ProductServer) seedData() {
	sampleProducts := []struct {
		name        string
		description string
		price       float64
		stock       int32
	}{
		{"Laptop", "High-performance laptop", 999.99, 50},
		{"Mouse", "Wireless gaming mouse", 49.99, 100},
		{"Keyboard", "Mechanical keyboard", 79.99, 75},
	}

	for _, p := range sampleProducts {
		id := uuid.New().String()
		s.products[id] = &pb.Product{
			Id:          id,
			Name:        p.name,
			Description: p.description,
			Price:       p.price,
			Stock:       p.stock,
			CreatedAt:   time.Now().Format(time.RFC3339),
		}
	}

	fmt.Printf("Seeded %d products\n", len(s.products))
}

func (s *ProductServer) CreateProduct(ctx context.Context, req *pb.CreateProductRequest) (*pb.Product, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	id := uuid.New().String()
	product := &pb.Product{
		Id:          id,
		Name:        req.Name,
		Description: req.Description,
		Price:       req.Price,
		Stock:       req.Stock,
		CreatedAt:   time.Now().Format(time.RFC3339),
	}

	s.products[id] = product
	return product, nil
}

func (s *ProductServer) GetProduct(ctx context.Context, req *pb.GetProductRequest) (*pb.Product, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	product, exists := s.products[req.Id]
	if !exists {
		return nil, status.Errorf(codes.NotFound, "Product with ID %s not found", req.Id)
	}

	return product, nil
}

func (s *ProductServer) GetAllProducts(ctx context.Context, req *pb.Empty) (*pb.ProductList, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	products := make([]*pb.Product, 0, len(s.products))
	for _, product := range s.products {
		products = append(products, product)
	}

	return &pb.ProductList{Products: products}, nil
}

func (s *ProductServer) UpdateProduct(ctx context.Context, req *pb.UpdateProductRequest) (*pb.Product, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	product, exists := s.products[req.Id]
	if !exists {
		return nil, status.Errorf(codes.NotFound, "Product with ID %s not found", req.Id)
	}

	product.Name = req.Name
	product.Description = req.Description
	product.Price = req.Price
	product.Stock = req.Stock

	return product, nil
}

func (s *ProductServer) DeleteProduct(ctx context.Context, req *pb.DeleteProductRequest) (*pb.DeleteProductResponse, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	_, exists := s.products[req.Id]
	if !exists {
		return nil, status.Errorf(codes.NotFound, "Product with ID %s not found", req.Id)
	}

	delete(s.products, req.Id)

	return &pb.DeleteProductResponse{
		Success: true,
		Message: fmt.Sprintf("Product with ID %s deleted successfully", req.Id),
	}, nil
}

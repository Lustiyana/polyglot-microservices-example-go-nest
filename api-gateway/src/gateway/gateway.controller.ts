import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Inject,
  OnModuleInit,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface UserService {
  createUser(data: any): Observable<any>;
  getUser(data: any): Observable<any>;
  getAllUsers(data: any): Observable<any>;
  updateUser(data: any): Observable<any>;
  deleteUser(data: any): Observable<any>;
}

interface ProductService {
  createProduct(data: any): Observable<any>;
  getProduct(data: any): Observable<any>;
  getAllProducts(data: any): Observable<any>;
  updateProduct(data: any): Observable<any>;
  deleteProduct(data: any): Observable<any>;
}

@Controller('api')
export class GatewayController implements OnModuleInit {
  private userService: UserService;
  private productService: ProductService;

  constructor(
    @Inject('USER_PACKAGE') private userClient: ClientGrpc,
    @Inject('PRODUCT_PACKAGE') private productClient: ClientGrpc,
  ) { }

  onModuleInit() {
    this.userService = this.userClient.getService<UserService>('UserService');
    this.productService =
      this.productClient.getService<ProductService>('ProductService');
  }

  // ===== USER ENDPOINTS =====
  @Post('users')
  createUser(@Body() createUserDto: any) {
    return this.userService.createUser(createUserDto);
  }

  @Get('users')
  getAllUsers() {
    return this.userService.getAllUsers({});
  }

  @Get('users/:id')
  getUser(@Param('id') id: string) {
    return this.userService.getUser({ id });
  }

  @Put('users/:id')
  updateUser(@Param('id') id: string, @Body() updateUserDto: any) {
    return this.userService.updateUser({ id, ...updateUserDto });
  }

  @Delete('users/:id')
  deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser({ id });
  }

  // ===== PRODUCT ENDPOINTS =====
  @Post('products')
  createProduct(@Body() createProductDto: any) {
    return this.productService.createProduct(createProductDto);
  }

  @Get('products')
  getAllProducts() {
    return this.productService.getAllProducts({});
  }

  @Get('products/:id')
  getProduct(@Param('id') id: string) {
    return this.productService.getProduct({ id });
  }

  @Put('products/:id')
  updateProduct(@Param('id') id: string, @Body() updateProductDto: any) {
    return this.productService.updateProduct({ id, ...updateProductDto });
  }

  @Delete('products/:id')
  deleteProduct(@Param('id') id: string) {
    return this.productService.deleteProduct({ id });
  }
}

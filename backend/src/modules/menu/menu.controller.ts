import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, Query, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { MenuService } from './menu.service';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { FirebaseAuthGuard } from '../auth/guards/firebase-auth.guard';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Menu')
@Controller('restaurants/:restaurantId/menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  // ── Categories ────────────────────────────────────────

  @Get('categories')
  @Public()
  @ApiOperation({ summary: 'Get all categories for a restaurant' })
  getCategories(@Param('restaurantId') restaurantId: string) {
    return this.menuService.getCategories(restaurantId);
  }

  @Post('categories')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a menu category' })
  createCategory(@Param('restaurantId') restaurantId: string, @Body() dto: CreateCategoryDto) {
    return this.menuService.createCategory(restaurantId, dto);
  }

  @Patch('categories/:id')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  updateCategory(@Param('id') id: string, @Body() dto: Partial<CreateCategoryDto>) {
    return this.menuService.updateCategory(id, dto);
  }

  @Delete('categories/:id')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  deleteCategory(@Param('id') id: string) {
    return this.menuService.deleteCategory(id);
  }

  // ── Items ─────────────────────────────────────────────

  @Get('items')
  @Public()
  @ApiOperation({ summary: 'Get all menu items' })
  getItems(
    @Param('restaurantId') restaurantId: string,
    @Query('categoryId') categoryId?: string,
  ) {
    return this.menuService.getItems(restaurantId, categoryId);
  }

  @Get('items/:id')
  @Public()
  @ApiOperation({ summary: 'Get a single menu item with supplements' })
  getItem(@Param('id') id: string) {
    return this.menuService.findItemById(id);
  }

  @Post('items')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a menu item' })
  createItem(@Param('restaurantId') restaurantId: string, @Body() dto: CreateMenuItemDto) {
    return this.menuService.createItem(restaurantId, dto);
  }

  @Patch('items/:id')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  updateItem(@Param('id') id: string, @Body() dto: UpdateMenuItemDto) {
    return this.menuService.updateItem(id, dto);
  }

  @Delete('items/:id')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  deleteItem(@Param('id') id: string) {
    return this.menuService.deleteItem(id);
  }
}

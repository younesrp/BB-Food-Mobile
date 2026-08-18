import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import type { CreateMenuItemDto } from './dto/create-menu-item.dto';
import type { UpdateMenuItemDto } from './dto/update-menu-item.dto';
import type { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class MenuService {
  constructor(private readonly prisma: PrismaService) {}

  // ── Categories ────────────────────────────────────────

  async getCategories(restaurantId: string) {
    return this.prisma.menuCategory.findMany({
      where: { restaurantId, isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: { _count: { select: { menuItems: true } } },
    });
  }

  async createCategory(restaurantId: string, dto: CreateCategoryDto) {
    return this.prisma.menuCategory.create({
      data: { ...dto, restaurantId },
    });
  }

  async updateCategory(id: string, dto: Partial<CreateCategoryDto>) {
    return this.prisma.menuCategory.update({ where: { id }, data: dto });
  }

  async deleteCategory(id: string) {
    return this.prisma.menuCategory.update({ where: { id }, data: { isActive: false } });
  }

  // ── Menu Items ─────────────────────────────────────────

  async getItems(restaurantId: string, categoryId?: string) {
    return this.prisma.menuItem.findMany({
      where: {
        restaurantId,
        isAvailable: true,
        ...(categoryId && { categoryId }),
      },
      orderBy: { sortOrder: 'asc' },
      include: {
        category: true,
        supplementGroups: {
          where: { isActive: true },
          orderBy: { sortOrder: 'asc' },
          include: {
            options: {
              where: { isActive: true },
              orderBy: { sortOrder: 'asc' },
            },
          },
        },
      },
    });
  }

  async findItemById(id: string) {
    const item = await this.prisma.menuItem.findUnique({
      where: { id },
      include: {
        category: true,
        supplementGroups: { include: { options: true } },
      },
    });
    if (!item) throw new NotFoundException(`Menu item #${id} not found`);
    return item;
  }

  async createItem(restaurantId: string, dto: CreateMenuItemDto) {
    return this.prisma.menuItem.create({
      data: { ...dto, restaurantId },
    });
  }

  async updateItem(id: string, dto: UpdateMenuItemDto) {
    await this.findItemById(id);
    return this.prisma.menuItem.update({ where: { id }, data: dto });
  }

  async deleteItem(id: string) {
    await this.findItemById(id);
    return this.prisma.menuItem.update({ where: { id }, data: { isAvailable: false } });
  }
}

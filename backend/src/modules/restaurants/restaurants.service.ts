import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import type { CreateRestaurantDto } from './dto/create-restaurant.dto';
import type { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import type { QueryRestaurantsDto } from './dto/query-restaurants.dto';

@Injectable()
export class RestaurantsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryRestaurantsDto) {
    const { search, city, isOpen, page = 1, limit = 20 } = query;
    return this.prisma.restaurant.findMany({
      where: {
        isActive: true,
        ...(isOpen !== undefined && { isOpen }),
        ...(city && { city: { contains: city, mode: 'insensitive' } }),
        ...(search && {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { cuisine: { has: search } },
          ],
        }),
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { averageRating: 'desc' },
    });
  }

  async findBySlug(slug: string) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { slug },
      include: {
        categories: {
          where: { isActive: true },
          orderBy: { sortOrder: 'asc' },
          include: {
            menuItems: {
              where: { isAvailable: true },
              orderBy: { sortOrder: 'asc' },
              include: { supplementGroups: { include: { options: true } } },
            },
          },
        },
        tables: { where: { isActive: true } },
      },
    });
    if (!restaurant) throw new NotFoundException(`Restaurant "${slug}" not found`);
    return restaurant;
  }

  async findById(id: string) {
    const restaurant = await this.prisma.restaurant.findUnique({ where: { id } });
    if (!restaurant) throw new NotFoundException(`Restaurant #${id} not found`);
    return restaurant;
  }

  async create(dto: CreateRestaurantDto) {
    return this.prisma.restaurant.create({ data: dto });
  }

  async update(id: string, dto: UpdateRestaurantDto) {
    await this.findById(id);
    return this.prisma.restaurant.update({ where: { id }, data: dto });
  }

  async delete(id: string) {
    await this.findById(id);
    return this.prisma.restaurant.update({ where: { id }, data: { isActive: false } });
  }
}

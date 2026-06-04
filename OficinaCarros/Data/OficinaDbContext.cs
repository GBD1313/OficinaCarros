using Microsoft.EntityFrameworkCore;
using OficinaCarros.Models;

namespace OficinaCarros.Data;

public class OficinaDbContext : DbContext
{

    public OficinaDbContext(DbContextOptions<OficinaDbContext> options) : base(options)
    {
    }

    public DbSet<Customer> Customers { get; set; }

    public DbSet<RepairOrder> RepairOrders { get; set; }
}
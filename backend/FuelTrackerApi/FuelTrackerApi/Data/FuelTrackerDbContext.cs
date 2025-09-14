using Microsoft.EntityFrameworkCore;
using FuelTrackerApi.Models;

namespace FuelTrackerApi.Data
{
    public class FuelTrackerDbContext : DbContext
    {
        public FuelTrackerDbContext(DbContextOptions<FuelTrackerDbContext> options)
           : base(options)
        {

        }

        public DbSet<User> Users { get; set; }
     

    }
}

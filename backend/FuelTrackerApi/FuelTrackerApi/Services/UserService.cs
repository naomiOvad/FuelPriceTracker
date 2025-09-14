using FuelTrackerApi.Data;
using FuelTrackerApi.Models;
using Microsoft.EntityFrameworkCore;

namespace FuelTrackerApi.Services
{
    public class UserService
    {
        private readonly FuelTrackerDbContext _context;

        public UserService(FuelTrackerDbContext context)
        {
            _context = context;
        }
        public List<User> GetAllUsers()
        {
            return _context.Users.ToList();
        }

        public async Task AddUserAsync(User user)
        {
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
        }

        public async Task<User?> GetUserByEmailAsync(string email)
        {
            return await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
        }

    }
}

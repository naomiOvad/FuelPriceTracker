using FuelTrackerApi.Models;
using FuelTrackerApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace FuelTrackerApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly UserService _userService;

        public UserController(UserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        public ActionResult<IEnumerable<User>> GetAllUsers()
        {
            var users = _userService.GetAllUsers();
            return Ok(users);
        }

        [HttpGet("by-email")]
        public async Task<ActionResult<User>> GetUserByEmailAsync([FromQuery] string email)
        {
            var user =await _userService.GetUserByEmailAsync(email);
            if (user == null)
                return NotFound("User not found");
            return Ok(user);
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] User user)
        {
            var existingUser = await _userService.GetUserByEmailAsync(user.Email); // 🛠️ await כאן חשוב

            if (existingUser != null)
                //return BadRequest("User already exists.");
                return BadRequest(user);

            await _userService.AddUserAsync(user);
            //return Ok("User registered successfully");
            return Ok(user);

        }
    }
}

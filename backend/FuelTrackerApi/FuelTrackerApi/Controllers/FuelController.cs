using FuelTrackerApi.Models;
using FuelTrackerApi.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json.Linq;

namespace FuelTrackerApi.Controllers
{
    // יצירת Controller עם פעולת API שמחזירה את הנתונים
    [ApiController]
    [Route("[controller]")]
    public class FuelController : ControllerBase
    {
        private readonly FuelService _fuelService;

        public FuelController(FuelService fuelService)
        {
            _fuelService = fuelService;
        }
        [HttpGet]
        public async Task<ActionResult<List<FuelRecord>>> Get([FromQuery] string fuelType, [FromQuery] string? period = null)
        {
            var allData = await _fuelService.GetFuelDataAsync();

            if (string.IsNullOrEmpty(fuelType))
                return BadRequest("יש לספק סוג דלק.");

            IEnumerable<FuelRecord> filteredData = allData.Where(f => f.ProductName == fuelType);

            if (!string.IsNullOrEmpty(period))
            {
                var now = DateTime.Now;
                DateTime fromDate = period switch
                {
                    "שבוע" => now.AddDays(-7),
                    "חודש" => now.AddMonths(-1),
                    "חצי שנה" => now.AddMonths(-6),
                    "שנה" => now.AddYears(-1),
                    _ => now
                };

                filteredData = filteredData
                    .Where(f =>
                        DateTime.TryParse(f.Date, out var dateVal) &&
                        dateVal >= fromDate
                    );
            }

            return Ok(filteredData.ToList());
        }


    }

}
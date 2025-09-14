using FuelTrackerApi.Models;
using Newtonsoft.Json.Linq;

namespace FuelTrackerApi.Services
{
    public class FuelService
    {
        private readonly HttpClient _httpClient;
        private const string apiUrl = "https://data.gov.il/api/3/action/datastore_search?resource_id=157689c0-69fb-4923-8b27-c780ed64199d";

        public FuelService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<List<FuelRecord>> GetFuelDataAsync()
        {
            var response = await _httpClient.GetStringAsync(apiUrl);
            
            var data = JObject.Parse(response);
            var records = data["result"]["records"];

            var fuelRecords = new List<FuelRecord>();

            foreach (var record in records)
            {
                fuelRecords.Add(new FuelRecord
                {
                    Date = record["תאריך"]?.ToString(),
                    ProductName = record["מוצר"]?.ToString(),
                    Price = record["מחיר"]?.ToString()
                });
            }
            return fuelRecords;
        }
    }
}

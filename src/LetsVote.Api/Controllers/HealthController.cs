using Microsoft.AspNetCore.Mvc;
namespace LetsVote.Api.Controllers;

[ApiController]
[Route("api/v1/health")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new { 
            status = "Healthy",
            service = "LetsVote.Api",
            timestampUtc = DateTime.UtcNow
                     });
    }
}
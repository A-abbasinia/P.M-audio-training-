using API.Models;
using API.Services;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

    [ApiController]
    [Route("api/[controller]")]
    public class UserActionController : ControllerBase
    {
        private readonly IUserActionService _userActionService;

        public UserActionController(IUserActionService userActionService)
        {
            _userActionService = userActionService;
        }

        // POST api/UserAction/LogClick
        [HttpPost("LogClick")]
        public IActionResult LogClick([FromBody] UserClickModel model)
        {
            if (model == null || string.IsNullOrEmpty(model.ButtonId))
                return BadRequest("Invalid click data");

            _userActionService.LogClick(model);
            return Ok(new { message = "Click logged successfully" });
        }

        // POST api/UserAction/PageEnter
        [HttpPost("PageEnter")]
        public IActionResult PageEnter()
        {
            _userActionService.LogPageEnter();
            return Ok(new { message = "Page enter logged successfully" });
        }

        // POST api/UserAction/PageExit
        [HttpPost("PageExit")]
        public IActionResult PageExit()
        {
            _userActionService.LogPageExit();
            return Ok(new { message = "Page exit logged successfully" });
        }
    }

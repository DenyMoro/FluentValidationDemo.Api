using FluentValidation;
using FluentValidation.Results;
using Microsoft.AspNetCore.Mvc;
using FluentValidationDemo.Api.Models;

namespace FluentValidationDemo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly IValidator<UserDto> _validator;

    public UserController(IValidator<UserDto> validator)
    {
        _validator = validator;
    }

    [HttpPost]
    public async Task<IActionResult> CreateUser(UserDto user)
    {
        ValidationResult result = await _validator.ValidateAsync(user);

        if (!result.IsValid)
        {
            var errors = result.Errors
                .GroupBy(e => e.PropertyName)
                .ToDictionary(
                    g => g.Key,
                    g => g.Select(e => e.ErrorMessage).ToArray()
                );

            return BadRequest(errors);
        }

        return Ok(new { message = "Користувач успішно створений!" });
    }
}

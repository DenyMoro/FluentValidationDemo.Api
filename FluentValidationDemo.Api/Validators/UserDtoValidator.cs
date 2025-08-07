using FluentValidation;
using FluentValidationDemo.Api.Models;

namespace FluentValidationDemo.Api.Validators;

public class UserDtoValidator : AbstractValidator<UserDto>
{
    public UserDtoValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Ім'я обов'язкове")
            .MinimumLength(3).WithMessage("Мінімум 3 символи");

        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email обов'язковий")
            .EmailAddress().WithMessage("Некоректний email");
    }
}

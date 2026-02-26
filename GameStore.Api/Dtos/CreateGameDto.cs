using System.ComponentModel.DataAnnotations;

namespace GameStore.Api.Dtos;

public record CreateGameDto(
    [Required][MaxLength(50)] string Name,
    [Range(1, 50)] int GenreId, 
    decimal Price,
    DateOnly ReleaseDate
);

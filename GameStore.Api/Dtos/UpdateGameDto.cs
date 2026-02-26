using System.ComponentModel.DataAnnotations;

namespace GameStore.Api.Dtos;

public record UpdateGameDto(
    string Name,
    [Range(1, 50)] int GenreId,
    decimal Price,
    DateOnly ReleaseDate
);

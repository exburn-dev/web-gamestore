using GameStore.Api.Data;
using GameStore.Api.Endpoints;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddValidation();
//builder.AddCorsOrigins();
builder.AddGameStoreDb();

var app = builder.Build();

//app.UseCors("AllowSpecificOrigin");

app.MapGamesEndpoints();
app.MapGenresEndpoints();
app.MigrateDb();

app.Run();

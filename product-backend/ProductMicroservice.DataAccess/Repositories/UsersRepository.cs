using ProductMicroservice.Domain.Abstractions.Repositories;
using ProductMicroservice.Domain.Models;
using Npgsql;
using Serilog;
using Microsoft.Extensions.DependencyInjection;
using ProductMicroservice.DataAccess.Helpers;

namespace ProductMicroservice.DataAccess.Repositories;

public class UsersRepository : IUsersRepository
{
    private readonly IServiceProvider _provider;

    public UsersRepository(IServiceProvider provider)
    {
        _provider = provider;
    }

    public async Task<User> GetById(int id)
    {
        try
        {
            await using NpgsqlConnection connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string query = SqlLoader.Load("User/GetById.sql");

            await using NpgsqlCommand command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue(id);

            await using NpgsqlDataReader reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                string email = reader.GetString(1);
                string passwordHash = reader.GetString(2);
                string salt = reader.GetString(3);
                Boolean isEmailConfirmed = reader.GetBoolean(4);
                int roleId = reader.GetInt32(5);
                string profileImageUrl = reader.GetString(6);

                return new User
                {
                    Id = id,
                    Email = email,
                    Salt = salt,
                    PasswordHash = passwordHash,
                    IsEmailConfirmed = isEmailConfirmed,
                    RoleId = roleId,
                    ProfileImageUrl = profileImageUrl
                };
            }
        }
        catch (Exception e)
        {
            Log.Error($"Something Went Wrong In UsersRepository::GetById {e.Message}");
            return new User();
        }

        return new User();
    }
}
using ProductMicroservice.Domain.Models;

namespace ProductMicroservice.Domain.Abstractions.Repositories;

public interface IUsersRepository
{
    Task<User> GetById(int id);
}
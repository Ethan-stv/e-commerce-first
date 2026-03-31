namespace AuthenticationMicroservice.Contracts.Requests;

public class UpdateUserRoleRequest
{
    public int UserId { get; set; }
    public int NewRoleId { get; set; }
}
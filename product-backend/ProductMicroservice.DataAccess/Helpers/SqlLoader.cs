namespace ProductMicroservice.DataAccess.Helpers;

public static class SqlLoader
{
    public static string Load(string relativePath)
    {
        var basePaths = new[]
        {
            Path.Combine(Directory.GetCurrentDirectory(), "ProductMicroservice.DataAccess", "SqlQueries"),
            Path.Combine(AppContext.BaseDirectory, "SqlQueries"),
            Path.Combine("/app", "SqlQueries")
        };

        foreach (var basePath in basePaths)
        {
            var fullPath = Path.Combine(basePath, relativePath);
            if (File.Exists(fullPath))
            {
                return File.ReadAllText(fullPath);
            }
        }

        throw new FileNotFoundException(
            $"SQL file not found: {relativePath}. Searched in: {string.Join(", ", basePaths)}. " +
            $"Current directory: {Directory.GetCurrentDirectory()}");
    }
}
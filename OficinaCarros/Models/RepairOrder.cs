namespace OficinaCarros.Models;

public class RepairOrder
{
    public int Id { get; set; }
    public int CustomerId { get; set; }
    public string Status { get; set; } = "Pendente";
    public string Description { get; set; } = string.Empty;
    public decimal EstimatedPrice { get; set; }
    public DateTime CreatedAt { get; set; }
    public Customer? Customer { get; set; }
}
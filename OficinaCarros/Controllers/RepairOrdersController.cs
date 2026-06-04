using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OficinaCarros.Data;
using OficinaCarros.Models;

namespace OficinaCarros.Controllers;

[Route("api/[controller]")]
[ApiController]

public class RepairOrdersController : ControllerBase
{
    private readonly OficinaDbContext _context;

    public RepairOrdersController(OficinaDbContext context)
    {
        _context = context;
    }


    [HttpGet]
    public async Task<ActionResult<IEnumerable<RepairOrder>>> GetRepairOrders()
    {
        return await _context.RepairOrders.Include(ro => ro.Customer).ToListAsync();
    }


    [HttpPost]
    public async Task<ActionResult<RepairOrder>> PostRepairOrders(RepairOrder repairOrder)
    {
        _context.RepairOrders.Add(repairOrder);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetRepairOrders), new { id = repairOrder.Id }, repairOrder);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<RepairOrder>> GetRepairOrder(int id)
    {
       var repairOrder = await _context.RepairOrders.Include(ro => ro.Customer).FirstOrDefaultAsync(ro => ro.Id == id);
        if (repairOrder == null)
        {
            return NotFound();
        }
        return repairOrder;
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> PutRepairOrder(int id, RepairOrder repairOrder)
    {
        var ExistingRepairOrder = await _context.RepairOrders.FindAsync(id);
        if (ExistingRepairOrder == null)
        {
            return NotFound();
        }
        ExistingRepairOrder.CustomerId = repairOrder.CustomerId;
        ExistingRepairOrder.Description = repairOrder.Description;
        ExistingRepairOrder.EstimatedPrice = repairOrder.EstimatedPrice;
        ExistingRepairOrder.Status = repairOrder.Status;
        await _context.SaveChangesAsync();
        return NoContent();

    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteRepairOrder(int id)
    {
        var repairOrder = await _context.RepairOrders.FindAsync(id);
        if ( repairOrder == null)
        {
            return NotFound();
        }
        _context.RepairOrders.Remove(repairOrder);
        await _context.SaveChangesAsync();
        return NoContent();
    }

}
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OficinaCarros.Data;
using OficinaCarros.Models;

namespace OficinaCarros.Controllers;

[Route("api/[controller]")]
[ApiController]
public class CustomersController : ControllerBase
{
    private readonly OficinaDbContext _context;

    public CustomersController(OficinaDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Customer>>> GetCustomers()
    {

        return await _context.Customers.ToListAsync();
    }


    [HttpPost]
    public async Task<ActionResult<Customer>> PostCustomer(Customer customer)
    {

        _context.Customers.Add(customer);

        await _context.SaveChangesAsync();


        return CreatedAtAction(nameof(GetCustomers), new { id = customer.Id }, customer);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Customer>> GetCustomer(int id)
    {
        var customer = await _context.Customers.FindAsync(id);
        if (customer == null)
        {
            return NotFound();
        }
        return customer;
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> PutCustomer(int id, Customer customer)
    {
        var ExistingCustomer = await _context.Customers.FindAsync(id);
        if (ExistingCustomer == null)
        {
            return NotFound();
        }
        ExistingCustomer.Name = customer.Name;
        ExistingCustomer.Phone = customer.Phone;
        ExistingCustomer.Email = customer.Email;
        await _context.SaveChangesAsync();
        return NoContent();

    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteCustomer(int id)
    {
        var customer = await _context.Customers.FindAsync(id);
        if ( customer == null)
        {
            return NotFound();
        }
        _context.Customers.Remove(customer);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
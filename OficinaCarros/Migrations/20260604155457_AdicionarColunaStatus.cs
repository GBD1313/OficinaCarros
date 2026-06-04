using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace OficinaCarros.Migrations
{
    /// <inheritdoc />
    public partial class AdicionarColunaStatus : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Status",
                table: "RepairOrders",
                type: "TEXT",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Status",
                table: "RepairOrders");
        }
    }
}

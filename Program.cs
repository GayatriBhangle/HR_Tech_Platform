
using hrms_payment_module.Configuration;
using hrms_payment_module.Data;
using hrms_payment_module.Repositories;
using hrms_payment_module.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;

namespace hrms_payment_module
{
    public class Program
    {
    
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen(options =>
            {
                options.SwaggerDoc("v1", new OpenApiInfo
                {
                    Title = "PeopleSync - HR Tech Platform",
                    Version = "v1.0",
                    Description = "Payment Microservice for PeopleSync - HR Tech Platform. This service manages payroll payment initiation and integrates with Razorpay."
                });
            });
            builder.Services.AddDbContext<PaymentDbContext>(options =>
             options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

        builder.Services.AddScoped<IPaymentRepository, PaymentRepository>();

        builder.Services.AddScoped<IPaymentService, PaymentService>();

        builder.Services.Configure<RazorpaySettings>(
            builder.Configuration.GetSection("Razorpay"));

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}

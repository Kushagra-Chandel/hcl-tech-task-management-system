using TaskManagement.Api.DTOs;

namespace TaskManagement.Api.Services.Interfaces
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskItemDto>> GetAllAsync();
        Task<TaskItemDto?> GetByIdAsync(int id);
        Task<TaskItemDto> CreateAsync(CreateTaskItemDto createTaskItemDto);
        Task<bool> UpdateAsync(int id, UpdateTaskItemDto updateTaskItemDto);
        Task<bool> DeleteAsync(int id);
    }
}
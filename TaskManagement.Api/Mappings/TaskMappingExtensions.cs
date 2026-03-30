using TaskManagement.Api.DTOs;
using TaskManagement.Api.Models.Entities;

namespace TaskManagement.Api.Mappings
{
    public static class TaskMappingExtensions
    {
        public static TaskItemDto ToDto(this TaskItem taskItem)
        {
            return new TaskItemDto
            {
                Id = taskItem.Id,
                Title = taskItem.Title,
                Description = taskItem.Description,
                Status = taskItem.Status,
                DueDate = taskItem.DueDate,
                CreatedAt = taskItem.CreatedAt,
                UpdatedAt = taskItem.UpdatedAt
            };
        }

        public static TaskItem ToEntity(this CreateTaskItemDto createTaskItemDto)
        {
            return new TaskItem
            {
                Title = createTaskItemDto.Title,
                Description = createTaskItemDto.Description,
                Status = createTaskItemDto.Status,
                DueDate = createTaskItemDto.DueDate,
                CreatedAt = DateTime.UtcNow
            };
        }

        public static void UpdateEntity(this UpdateTaskItemDto updateTaskItemDto, TaskItem taskItem)
        {
            taskItem.Title = updateTaskItemDto.Title;
            taskItem.Description = updateTaskItemDto.Description;
            taskItem.Status = updateTaskItemDto.Status;
            taskItem.DueDate = updateTaskItemDto.DueDate;
            taskItem.UpdatedAt = DateTime.UtcNow;
        }
    }
}
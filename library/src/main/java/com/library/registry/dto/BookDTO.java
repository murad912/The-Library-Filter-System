package com.library.registry.dto;


import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class BookDTO {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Author is required")
    private String author;

    @Size(max = 50, message = "Genre cannot exceed 50 characters")
    private String genre;

    @Min(value = 1, message = "Book must have at least 1 page")
    private Integer pages;

    @Max(value = 2026, message = "Publish year cannot be in the future")
    private Integer publishYear;
}

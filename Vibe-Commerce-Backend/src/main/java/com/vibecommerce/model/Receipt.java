package com.vibecommerce.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Receipt {
    private String customerName;
    private String customerEmail;
    private double total;
    private LocalDateTime timestamp;
}

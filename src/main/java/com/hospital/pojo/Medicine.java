package com.hospital.pojo;


import lombok.Data;

@Data
public class Medicine {
    private Integer id;
    private String medicineName;
    private Integer price;
    private String description;
}

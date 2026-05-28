package com.hospital.pojo;

import lombok.Data;
import lombok.EqualsAndHashCode;

import java.util.List;

@EqualsAndHashCode(callSuper = true)
@Data
public class Patient extends User {
    private Integer gender;
    private Integer age;
    private String phone;
    private String email;
    private List<RegistrationRecord> registrationRecords;
}
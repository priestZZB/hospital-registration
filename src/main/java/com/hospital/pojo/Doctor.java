package com.hospital.pojo;

import lombok.Data;
import lombok.EqualsAndHashCode;

@EqualsAndHashCode(callSuper = true)
@Data
public class Doctor extends User {
    private Integer gender;
    private Integer age;
    private Integer officeId;
    private Integer roomId;
    private Integer career;
    private String description;
    private String magic;
    private String officeName;
    private String roomName;
}
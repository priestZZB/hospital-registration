package com.hospital.pojo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class Query {
    private Object query;
    private Integer page;
    private Integer size;
    private LocalDateTime begin;
    private LocalDateTime end;
}
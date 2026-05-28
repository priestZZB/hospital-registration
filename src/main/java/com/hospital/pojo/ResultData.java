package com.hospital.pojo;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ResultData {
    private Long total;
    private Integer type;
    private Object data;
}

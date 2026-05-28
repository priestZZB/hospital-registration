package com.hospital.pojo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Response implements Serializable {
    private static final long serialVersionUID = 1L;
    
    private Integer code;
    private String message;
    private Object data;

    //成功并返回数据
    public static Response success(Object data){
        return new Response(200,"操作成功",data);
    }

    //成功但不返回数据
    public static Response success(){
        return new Response(200,"操作成功",null);
    }

    //失败并返回数据
    public static Response error(String message){
        return new Response(400,message,null);
    }
}
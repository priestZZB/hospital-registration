package com.hospital.service;


import com.hospital.pojo.Patient;
import com.hospital.pojo.ResultData;

public interface HomePageService {
    ResultData login(String account, String password);

    void register(Patient patient);

    void updatePassword(String account, String password);
}

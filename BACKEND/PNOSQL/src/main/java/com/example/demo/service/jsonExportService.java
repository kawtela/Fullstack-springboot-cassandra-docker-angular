package com.example.demo.service;

import com.example.demo.model.Employee;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.File;
import java.io.IOException;
import java.util.List;

public class jsonExportService {
    public static void exportToJson(List<Employee> employees, String filename) throws IOException {
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.writeValue(new File(filename), employees);
    }
}

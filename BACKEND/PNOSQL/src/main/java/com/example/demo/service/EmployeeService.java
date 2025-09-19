package com.example.demo.service;

import com.example.demo.model.Employee;
import com.example.demo.repository.Employeerepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
@Service
public class EmployeeService {
    @Autowired
    private Employeerepo employeeRepository;



    // Récupérer tous les employés
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Sauvegarder un employé
    public Employee saveEmployee(Employee employee) {
        employee.setId(UUID.randomUUID());
        return employeeRepository.save(employee);
    }

    // Récupérer un employé par son ID
    public Employee getEmployeeById(UUID id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found with id: " + id));
    }
    public List<Employee> getEmployeeByUsername(String username){
        return employeeRepository.findByUsernameContainingIgnoreCase(username);
    }

    // Supprimer un employé et ses salaires associés
    @Transactional
    public void deleteEmployee(UUID id) {
        if (!employeeRepository.existsById(id)) {
            throw new IllegalArgumentException("Employee not found with id: " + id);
        }


        employeeRepository.deleteById(id); // Suppression de l'employé
    }

    // Mettre à jour les informations d'un employé
    public Employee updateEmployee(UUID id, Employee updatedEmployee) {
        Employee existingEmployee = getEmployeeById(id);
        existingEmployee.setFname(updatedEmployee.getFname());
        existingEmployee.setLname(updatedEmployee.getLname());
        existingEmployee.setAdresse(updatedEmployee.getAdresse());
        existingEmployee.setRole(updatedEmployee.getRole());
        existingEmployee.setUsername(updatedEmployee.getUsername());
        existingEmployee.setPassword(updatedEmployee.getPassword());
        existingEmployee.setTel(updatedEmployee.getTel());
        existingEmployee.setMail(updatedEmployee.getMail());
        return employeeRepository.save(existingEmployee);
    }
    public void saveAll(List<Employee> employees) {
        employeeRepository.saveAll(employees);
    }





}

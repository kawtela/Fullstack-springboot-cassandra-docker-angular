package com.example.demo.repository;

import com.example.demo.model.Employee;
import org.springframework.data.cassandra.repository.CassandraRepository;
import org.springframework.data.cassandra.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
@Repository
public interface Employeerepo extends CassandraRepository<Employee, UUID> {
    Optional<Employee> findByUsernameAndPassword(String username, String password);
    @Query("SELECT * FROM employees WHERE username = :username ALLOW FILTERING")

    List<Employee> findByUsernameContainingIgnoreCase(@Param("username")String username) ;


}

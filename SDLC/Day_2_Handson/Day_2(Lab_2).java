public class Employee {
    private int employeeId;
    private String employeeName;
    private String department;
    private int salary;

    public Employee(int employeeId, String employeeName, String department, int salary) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.department = department;
        this.salary = salary;
    }

    public void displayEmployee() {
        System.out.println("Employee Details");
        System.out.println("ID: " + employeeId);
        System.out.println("Name: " + employeeName);
        System.out.println("Department: " + department);
        System.out.println("Salary: " + salary);
    }

    public void updateSalary(int newSalary) {
        this.salary = newSalary;
        System.out.println("Salary updated successfully to " + this.salary);
    }

    public int annualSalary() {
        return this.salary * 12;
    }

    public static void main(String[] args) {
        Employee employee = new Employee(101, "John Doe", "IT", 50000);
        employee.displayEmployee();
        employee.updateSalary(55000);
        System.out.println("Annual Salary: " + employee.annualSalary());
    }
}

def calculate_grade():
    print("Welcome to the Student Grade Calculator")
    print("-" * 39)
    try:
        num_subjects = int(input("Enter the number of subjects: "))
        if num_subjects <= 0:
            print("Number of subjects must be greater than 0.")
            return

        marks = []
        for i in range(num_subjects):
            while True:
                try:
                    mark = float(input(f"Enter marks obtained in subject {i+1} (out of 100): "))
                    if 0 <= mark <= 100:
                        marks.append(mark)
                        break
                    else:
                        print("Invalid input. Marks should be between 0 and 100.")
                except ValueError:
                    print("Invalid input. Please enter a numerical value.")

        total_marks = sum(marks)
        average_percentage = total_marks / num_subjects

        # Grade assignment based on standard brackets
        if average_percentage >= 90:
            grade = 'A+'
        elif average_percentage >= 80:
            grade = 'A'
        elif average_percentage >= 70:
            grade = 'B'
        elif average_percentage >= 60:
            grade = 'C'
        elif average_percentage >= 50:
            grade = 'D'
        else:
            grade = 'F'

        print("\n--- Results ---")
        print(f"Total Marks: {total_marks:.2f} / {num_subjects * 100}")
        print(f"Average Percentage: {average_percentage:.2f}%")
        print(f"Grade: {grade}")

    except ValueError:
        print("Invalid input for number of subjects. Please enter an integer.")

if __name__ == "__main__":
    calculate_grade()

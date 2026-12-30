from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Users
from .serializer import EmployeeSerializer

@api_view(['GET', 'POST', 'PUT', 'DELETE'])
def employee_api(request, id=None):

    # GET: Fetch all employees
    if request.method == 'GET':

        if id is not None:
            try:
                employee = Users.objects.get(id=id)
            except Users.DoesNotExist:
                return Response({"error": "Employee not found"}, status=404)

            serializer = EmployeeSerializer(employee)
            return Response(serializer.data)

        employees = Users.objects.all()
        serializer = EmployeeSerializer(employees, many=True)
        return Response(serializer.data)


    # POST: Create new employee
    elif request.method == 'POST':
        serializer = EmployeeSerializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


    # PUT: Update existing employee
    elif request.method == 'PUT':
        try:
            employee = Users.objects.get(id=id)
        except Users.DoesNotExist:
            return Response(
                {"error": "Employee not found"},
                status=404
            )

        serializer = EmployeeSerializer(
            employee,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)


    # DELETE: Delete employee
    elif request.method == 'DELETE':
        try:
            employee = Users.objects.get(id=id)
        except Users.DoesNotExist:
            return Response(
                {"error": "Employee not found"},
                status=404
            )

        employee.delete()

        return Response(
            {"message": "Employee deleted successfully"},
            status=200
        )
    




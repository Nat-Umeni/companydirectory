/**
 * toastr config
 */


toastr.options.closeButton = true;

toastr.options = {
  'positionClass': 'toast-top-center',
  'closeButton': true,
};


/**
 * toastr config
 */
function showSuccess(message){
  toastr.success(message, {timeOut: 2000})
};

function showError(error){
  toastr.error(error, {timeOut: 5000})
};

function showInfo(info){
  toastr.info(info, {timeOut: 2000})
};


/**
 * Main functions
 * refreshPersonnel,
 * departments,
 * locations,
 * refresh tabbed table
 */

function handlePersonnelRows(resultObject){

  $('#personnelTableBody').html('')

  var frag = document.createDocumentFragment();

  const hiddenCellClass = "align-middle d-none d-md-table-cell";

  resultObject.data.forEach(function(item, index){

    var row = document.createElement('tr');

    //First and lastname row
    var firstAndLastNameSlot = document.createElement('td');
    firstAndLastNameSlot.classList = "align-middle text-nowrap";

    var firstNameText = document.createTextNode(item.firstName);
    var lastNameText = document.createTextNode(item.lastName);

    firstAndLastNameSlot.append(lastNameText, ', ', firstNameText);

    row.append(firstAndLastNameSlot);
    //First and lastname end


    //jobtitle
    var jobTitleSlot = document.createElement('td');
    jobTitleSlot.classList = hiddenCellClass;

    var jobTitleText = document.createTextNode(item.jobTitle);
    
    jobTitleSlot.append(jobTitleText);
    row.append(jobTitleSlot);

    //jobtitle row end


    //Department
    var departmentSlot = document.createElement('td');
    departmentSlot.classList = hiddenCellClass;

    var departmentText = document.createTextNode(item.department);

    departmentSlot.append(departmentText);
    row.append(departmentSlot)
    //Department row end


    //Email
    var emailSlot = document.createElement('td');
    emailSlot.classList = hiddenCellClass;
    
    var emailText = document.createTextNode(item.email);
    emailSlot.append(emailText);

    row.append(emailSlot);
    //Email end


    //Location
    var locationSlot = document.createElement('td');
    locationSlot.classList = hiddenCellClass;

    var locationText = document.createTextNode(item.locationName)
    locationSlot.append(locationText);

    row.append(locationSlot);

    //Location end


    //Buttons
    var buttonSlot = document.createElement('td');
    buttonSlot.classList = "text-end text-nowrap";

    //Create the edit button
    var editBtn = document.createElement('button');
      editBtn.classList = "btn btn-primary btn-sm mx-1";
      editBtn.setAttribute('type', 'button')
      editBtn.setAttribute("data-bs-toggle", 'modal');
      editBtn.setAttribute("data-bs-target", '#editPersonnelModal');
      editBtn.setAttribute("data-id", item.id);

      //Edit icon for edit btn
      var editIcon = document.createElement('i');
      editIcon.classList = "fa-solid fa-pencil fa-fw";

    //Add icon to button
    editBtn.appendChild(editIcon);

  
    //End edit button

    //Start delete BUTTON
    var deleteBtn = document.createElement('button');
      deleteBtn.setAttribute('type', 'button');
      deleteBtn.classList = "btn btn-primary btn-sm mx-1";
      deleteBtn.setAttribute("data-bs-toggle", 'modal');
      deleteBtn.setAttribute("data-bs-target", '#deletePersonnelModal');
      deleteBtn.setAttribute("data-id", item.id);

      var deleteIcon = document.createElement('i');
      deleteIcon.classList = "fa-solid fa-trash fa-fw";

    //Add icon to delete btn
    deleteBtn.appendChild(deleteIcon);

    //end delete button


    buttonSlot.appendChild(editBtn);
    buttonSlot.appendChild(deleteBtn);
    //buttons end

    //Add butons to the row
    row.append(buttonSlot);
    
    frag.append(row);

  })

  $('#personnelTableBody').append(frag);
}

//Handle personnel rows end

function refreshPersonnel(){
  $.ajax({
    url: './php/getAllPersonnel.php',
    datatype: 'json', 

    success: function(result){

      if (result.status.code == 200){
        handlePersonnelRows(result)
      }

    },

    error: function(jqXHR){
      showError('Failed to load all personnel, please try again.')
    }
  })
}
//get all personnel function end



function refreshFilteredPersonnel(filtered){

  $('#personnelTableBody').html('');

  if (filtered.status.code == 200){

    handlePersonnelRows(filtered);

  }
}


/**
 * HANDLE DEPARTMENT ROWS
*/


function handleDepartmentRows(resultObject){
  
  $('.deleteDepartmentBtn').off();
  $('#departmentTableBody').html('');

  var frag = document.createDocumentFragment();
  const hiddenCellClass = "align-middle d-none d-md-table-cell";

  resultObject.data.forEach(function(item, index){

    var row = document.createElement('tr');

    //Department Name Cell
    var departmentNameSlot = document.createElement('td');
    departmentNameSlot.classList = 'align-middle text-nowrap';

    var departmentNameText = document.createTextNode(item.name);

    departmentNameSlot.append(departmentNameText);
    row.appendChild(departmentNameSlot);
    //Department name cell end

    
    //Location name
    var locationNameSlot = document.createElement('td');
    locationNameSlot.classList = hiddenCellClass;

    var locationNameText = document.createTextNode(item.location);

    locationNameSlot.append(locationNameText);
    row.appendChild(locationNameSlot);
    //Location name end

    var btnSlot = document.createElement('td');
    btnSlot.classList = 'align-middle text-end text-nowrap';

    
    //Create the edit button
    var editBtn = document.createElement('button');
      editBtn.classList = "btn btn-primary btn-sm mx-1 ";
      editBtn.setAttribute('type', 'button')
      editBtn.setAttribute("data-bs-toggle", 'modal');
      editBtn.setAttribute("data-bs-target", '#editDepartmentModal');
      editBtn.setAttribute("data-id", item.departmentID);

      //Edit icon for edit btn
      var editIcon = document.createElement('i');
      editIcon.classList = "fa-solid fa-pencil fa-fw";

    //Add icon to button
    editBtn.appendChild(editIcon);
    //End edit button

    //Start delete BUTTON
    var deleteBtn = document.createElement('button');
      deleteBtn.setAttribute('type', 'button');
      deleteBtn.classList = "btn btn-primary btn-sm mx-1 deleteDepartmentBtn";
      deleteBtn.setAttribute("data-id", item.departmentID);

      var deleteIcon = document.createElement('i');
      deleteIcon.classList = "fa-solid fa-trash fa-fw";

    //Add icon to delete btn
    deleteBtn.appendChild(deleteIcon);

    //end delete button

    //Add event listener to button

    deleteBtn.addEventListener('click', function(){

      const id = $(this).attr("data-id");
    
      $.ajax({
        url: './php/getDepartmentByID.php',
        datatype: 'json',
        type: 'POST',
        data: {
          id: id
        },
    
        success: function(department){
    
            if (department.status.code = '200'){
    
              //update hidden id input with value for later when submitted
              $('#deleteDepartmentID').val(department.data[0].id);
    
              $.ajax({
                url: './php/checkDepartment.php',
                datatype: 'json',
                type: 'POST',
                data: {
                  departmentID: id
                },
    
                success: function(result){
    
                  
                  //If the result is ol
                  if (result.status.code == 200) {
    
                    //And if there is a count of more than 0 people, you can't remove
                    if(result.data[0].count > 0){
    
                      $('#delDepCloseBtn').text('CANCEL');
    
                      $('#deleteDepBtn').hide();
                      
                      $('#deleteDepTitle').text('Failed to delete')
    
                      $('#deleteDepMsg').html(`              
                      
                        You cannot remove the entry for <span class="fw-bold">${department.data[0].name}</span> because it has <span class="fw-bold">${result.data[0].count}</span> employees assigned to it.
    
                      `)
    
                      $('#deleteDepartmentModal').modal('show');
    
                    } else if(result.data[0].count == 0){
    
                      //You can remove
    
                      $('#delDepCloseBtn').text('NO');
    
                      $('#deleteDepBtn').show();
    
                      $('#deleteDepTitle').text('Delete department?')
    
                      $('#deleteDepMsg').html(`Are you sure you want to delete <span class="fw-bold">${department.data[0].name}</span>?`)
    
                      $('#deleteDepartmentModal').modal('show');
    
                    }
    
    
                  } else {
    
                    showError(`Error retrieving data for ${result.data[0].name}`);
    
                  }
                },
    
                error: function(jqXHR){
                }
              })
    
            }
          },
    
          error: function(jqXHR, errorThrown, textStatus){
            showError('Error fetching data for this department');
          }
      })
    });

    btnSlot.append(editBtn);
    btnSlot.append(deleteBtn);

    row.append(btnSlot);

    frag.append(row);

  });

  $('#departmentTableBody').append(frag);

}

//Refresh departments
function refreshDepartments(){
  // Refresh department table
   $.ajax({
      url: './php/getAllDepartments.php',
      type: 'POST',
      datatype: 'json',
      
      success: function (departments){

        $('#searchInp').val('');
        handleDepartmentRows(departments);
      },

      error: function(jqXHR, textStatus, errorThrown){
        showError('Failed to load all departments')
      }
    });
}
//refresh departments end

function populateDeptDropdown(dropdownID){
  
  $.ajax({
    url: './php/getAllDepartments.php',
    datatype: 'json',
    success: function(result){

     $(`${dropdownID}`).html('');

      for (let i=0; i<result.data.length; i++){
        $(`${dropdownID}`).append(`<option value='${result.data[i].departmentID}'>${result.data[i].name}</option>`);
      }
    },

    error: function (jqXHR, errorThrown, textStatus){
      showError('Failed to load department options, please refresh the page')
    }
  })
  
  
}

function populateDeptFilter(dropdownID){
  
  $.ajax({
    url: './php/getAllDepartments.php',
    datatype: 'json',
    success: function(result){
     
     $(`${dropdownID}`).html('');
     $(`${dropdownID}`).append(`<option value='0'>All</option>`);

      for (let i=0; i<result.data.length; i++){
        $(`${dropdownID}`).append(`<option data-id="${result.data[i].name}" value='${result.data[i].departmentID}'>${result.data[i].name}</option>`);
      }
    },

    error: function (jqXHR, errorThrown, textStatus){
      
    }
  })
  
  
}

function populateLocationDropdown(dropdownID){
  $.ajax({
    url: './php/getAllLocations.php',
    datatype: 'json',
    success: function(result){
      
     $(`${dropdownID}`).html('');
     
      for (let i=0; i<result.data.length; i++){
        $(`${dropdownID}`).append(`<option data-id="${result.data[i].name}" value='${result.data[i].id}'>${result.data[i].name}</option>`);
      }
    },

    error: function (jqXHR, errorThrown, textStatus){
      
    }
  })
}


function populateLocationFilter(dropdownID){
  $.ajax({
    url: './php/getAllLocations.php',
    datatype: 'json',
    success: function(result){
      
     $(`${dropdownID}`).html('');
     $(`${dropdownID}`).append(`<option value='0'>All</option>`);

      for (let i=0; i<result.data.length; i++){
        $(`${dropdownID}`).append(`<option data-id="${result.data[i].name}" value='${result.data[i].id}'>${result.data[i].name}</option>`);
      }
    },

    error: function (jqXHR, errorThrown, textStatus){
      
    }
  })
}

//getAll locations



function refreshLocations(){

  $.ajax({
    url: './php/getAllLocations.php',
    datatype: 'json',

    success: function (result){
        
      if (result.status.code == 200){

        $('#locationTableBody').html('');
        $('#searchInp').val('');

        var frag = document.createDocumentFragment();
        
        result.data.forEach(function(item, index){

          var row = document.createElement('tr');
          
          var locationNameSlot = document.createElement('td');
          locationNameSlot.classList = 'align-middle text-nowrap';

          var locationNameText = document.createTextNode(item.name);
          locationNameSlot.append(locationNameText);

          row.appendChild(locationNameSlot);

          //Create the button td
          var btnSlot = document.createElement('td');
          btnSlot.classList = 'align-middle text-end text-nowrap';

          //Create the edit button
          var editBtn = document.createElement('button');
          editBtn.classList = "btn btn-primary btn-sm mx-1";
          editBtn.setAttribute('type', 'button')
          editBtn.setAttribute("data-bs-toggle", 'modal');
          editBtn.setAttribute("data-bs-target", '#editLocationModal');
          editBtn.setAttribute("data-id", item.id);

            //Edit icon for edit btn
            var editIcon = document.createElement('i');
            editIcon.classList = "fa-solid fa-pencil fa-fw";

       
          editBtn.appendChild(editIcon);
          //End edit button

          //Start delete BUTTON
          var deleteBtn = document.createElement('button');
            deleteBtn.setAttribute('type', 'button');
            deleteBtn.classList = "btn btn-primary btn-sm mx-1";
            deleteBtn.setAttribute("data-bs-toggle", 'modal');
            deleteBtn.setAttribute("data-bs-target", '#deleteLocationModal');
            deleteBtn.setAttribute("data-id", item.id);

              var deleteIcon = document.createElement('i');
              deleteIcon.classList = "fa-solid fa-trash fa-fw";

            
            deleteBtn.appendChild(deleteIcon);

            //end delete button

            btnSlot.append(editBtn);
            btnSlot.append(deleteBtn);

            row.append(btnSlot);

            frag.append(row);

        })

        $('#locationTableBody').append(frag);
        
      }
    }, 

    error: function(jqXHR){
      
    }
  })
          
}    





/**
 * getAll functions end
 */

//Refresh correct table
function refreshFocusedTable(){
  if ($("#personnelBtn").hasClass("active")) {

    $("#filterBtn").attr("disabled", false);
    
    refreshPersonnel();
    
  } else if($("#departmentsBtn").hasClass("active")) {

    $("#filterBtn").attr("disabled", true);
      
    refreshDepartments();
      
  } else if($("#locationsBtn").hasClass("active")){

    refreshLocations();

  } else {

    $("#filterBtn").attr("disabled", true);

    refreshFavourites();

  }
};


//Open correct modal for whatever table is on focus
function openActiveAddModal(){
  if ($("#personnelBtn").hasClass("active")) {

    //populate the department dropdown
    populateDeptDropdown('#addPersonnelDepartment');

    //then open modal
    $('#addPersonnelModal').modal('show');

  } else {
    
    if ($("#departmentsBtn").hasClass("active")) {
      
      populateLocationDropdown('#addDepartmentLocation');
      
      $('#addDepartmentModal').modal('show');
      
    } else {
      
      $('#addLocationModal').modal('show');

    }
    
  }
};


function getActiveModal(){
  if ($("#personnelBtn").hasClass("active")) {
    
    return 'personnel'
    
  } else {
    
    if ($("#departmentsBtn").hasClass("active")) {
      
      return 'department'
      
    } else {

      return 'location'   

    }
    
  }
}

//Tab btn click handlers
$("#personnelBtn").on('click', function(){
 
  $("#filterBtn").attr("disabled", false);

  refreshPersonnel()

});

$('#departmentsBtn').on('click', function(){
  
  $("#filterBtn").attr("disabled", true);

  refreshDepartments()

})


$('#locationsBtn').on('click', function(){
  
  $("#filterBtn").attr("disabled", true);

  refreshDepartments()

});


$(document).ready(function (){

  refreshPersonnel();
  refreshDepartments();
  refreshLocations();
  
  if ($('#preloader').length) {
      $('#preloader').delay(2000).fadeOut('slow', function () {
          $(this).remove();
      });
  }
});


/**
 * Helper Functions end
*/


//To show message when user is done typing, rather than every key up event
var typingTimer;                
var doneTypingInterval = 500;  //time in ms

//on keyup, start the countdown
$('#searchInp').on('keyup', function(){
  clearTimeout(typingTimer);

  //so it won't call doneTyping if input is empty
  if ($('#searchInp').val()) {
      typingTimer = setTimeout(doneTyping, doneTypingInterval);
  } else{
    refreshPersonnel()
  }
});






//done typing function for above
function doneTyping () {
    const currentText = $('#searchInp').val();

    $.ajax({
        url: './php/SearchAll.php',
        datatype: 'json',
        type: 'POST',
        data: {
            txt: currentText
        },

        success: function(filtered){

          if (filtered.status.code =='200'){

            if(filtered.data.found.length){

              $('#personnelTableBody').html('')

              for (let i=0; i<filtered.data.found.length; i++){

                const lastName = filtered.data.found[i].lastName;
                const firstName = filtered.data.found[i].firstName;
                const jobTitle = filtered.data.found[i].jobTitle;
                const department = filtered.data.found[i].departmentName;
                const email = filtered.data.found[i].email;
                const location = filtered.data.found[i].locationName;
            
                $('#personnelTableBody').append(`
                    <tr>
                      <td class="align-middle text-nowrap">
                          ${lastName}, ${firstName}
                      </td>
                      <td class="align-middle text-nowrap d-none d-md-table-cell">
                          ${jobTitle}
                      </td>
                      <td class="align-middle text-nowrap d-none d-md-table-cell">
                          ${department}
                      </td>
                      <td class="align-middle text-nowrap d-none d-md-table-cell">
                          ${email}
                      </td>
                      <td class="align-middle text-nowrap d-none d-md-table-cell">
                          ${location}
                      </td>
                      <td class="text-end text-nowrap">
                        <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editPersonnelModal" data-id="${filtered.data.found[i].id}">
                          <i class="fa-solid fa-pencil fa-fw"></i>
                        </button>
                        <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#deletePersonnelModal" data-id="${filtered.data.found[i].id}">
                          <i class="fa-solid fa-trash fa-fw"></i>
                        </button>
                      </td>
                    </tr>
                `)
              }
            } else{
              showInfo("Couldn't find any results for that search term")
            }

          }  
        },

        error: function(jqXHR, textStatus, errorThrown){
          
        }

    });   
}


$("#refreshBtn").on('click', function () {

  refreshFocusedTable();  

  $('#searchInp').val('');  

  showSuccess('Successfully refreshed')

});



$('#filterPersonnelModal').on('show.bs.modal', function(){

  var currentDepVal = $('#departmentFilter').val(); 
  var currentLocVal = $('#locationFilter').val();  

  $.ajax({
    url: './php/getAllLocations.php',
    datatype: 'json',
    success: function(result){
      
      $('#locationFilter').html("");
      $('#locationFilter').append(`<option value='0'>All</option>`);

      for (let i=0; i<result.data.length; i++){
        $('#locationFilter').append(`<option data-id="${result.data[i].name}" value='${result.data[i].id}'>${result.data[i].name}</option>`);
      }

      $('#locationFilter').val(currentLocVal);

    },

    error: function (jqXHR, errorThrown, textStatus){
      
    }
  });

  $.ajax({
    url: './php/getAllDepartments.php',
    datatype: 'json',
    success: function(result){
      
      $('#departmentFilter').html("");
      $('#departmentFilter').append(`<option value='0'>All</option>`);

      for (let i=0; i<result.data.length; i++){
        $('#departmentFilter').append(`<option data-id="${result.data[i].name}" value='${result.data[i].departmentID}'>${result.data[i].name}</option>`);
      }

      $('#departmentFilter').val(currentDepVal);

    },

    error: function (jqXHR, errorThrown, textStatus){
      
    }
  }); 


});



//Handle filter on change options correctly
//filterPersonnelDropdowns

$('#departmentFilter').change(function(){
  
    if (this.value > 0){

      $('#locationFilter').val(0);
  
      $.ajax({
        url: './php/filterPersonnelByDept.php',
        type:'POST',
        datatype: 'json',
        data: {
          deptID: this.value,
        },
    
        success: function (filtered){
  
          if (filtered.status.code == '200'){
  
            refreshFilteredPersonnel(filtered);
  
          }
        },
    
        error: function(jqXHR, errorThrown, textStatus){
          
        }
      })
    }
});

$('#locationFilter').change(function(){

  if (this.value > 0){

    $('#departmentFilter').val(0);

    $.ajax({
      url: './php/filterPersonnelByLoc.php',
      type:'POST',
      datatype: 'json',
      data: {
        locationID: this.value
      },
  
      success: function (filtered){
      
        if(filtered.status.code == '200'){

          refreshFilteredPersonnel(filtered);

        }
        
      },
  
      error: function(jqXHR, errorThrown, textStatus){

      }

    })
  }
});



/**
 * addBtn for personnel/dept/location 
 */

$("#addBtn").on('click', function () {

  // Replicate the logic of the refresh button on 'click', to open the add modal for the table that is currently on display
  refreshFocusedTable();
  openActiveAddModal();

});



/**
 * 
 * PERSONNEL RELATED BELOW
 * 
 */


//Add personnel
$('#addPersonnelForm').on('submit', function(e){
  e.preventDefault();

  const name = $('#addPersonnelFirstName').val();
  const lastName = $('#addPersonnelLastName').val();
  const jobTitle = $('#addPersonnelJobTitle').val();
  const email = $('#addPersonnelEmailAddress').val();
  const dept = $('#addPersonnelDepartment').val();

  //Use search all to find very simular emails, (people can have same first and last names, but won't have same email)

    $.ajax({
      url: './php/SearchAll.php',
      datatype: 'json',
      type: 'POST',
      data: {
        txt: email
      },

      success: function(result){

        if(result.status.code == '200'){

          //If result is 0, then email does not currently exist and should follow through with adding personnel
          if(!result.data.found.length){

            //get the correct id for the department first
            $.ajax({
              url: './php/insertPersonnel.php',
              datatype: 'json',
              type: 'POST',
              data: {
                name: name,
                lastName: lastName,
                jobTitle: jobTitle,
                email: email,
                deptID: dept
              }, 
          
              success: function(personnelResult){
          
                if(personnelResult.status.code == '200'){

                  refreshPersonnel();

                  showSuccess(`Added ${name} ${lastName} to personnel`);
                }
                
              },
          
              error: function(jqXHR, errorThrown, textStatus){
                
              }
          
            });
              

          } else{
            
            
            showError(`There was an error adding ${name}, they may exist already`);

          }
        }
      },

      error: function(jqXHR, textStatus, errorThrown){
        
      }

    });
  });

  //When modal is hidden reset the inputs to nothing
  $('#addPersonnelModal').on('hidden.bs.modal', function(){
    
    $('#addPersonnelFirstName').val('');
    $('#addPersonnelLastName').val('');
    $('#addPersonnelJobTitle').val('');
    $('#addPersonnelEmailAddress').val('');

  });



//Edit personnel modal
$("#editPersonnelModal").on("show.bs.modal", function (e) {
  
  $.ajax({
    url: "./php/getPersonnelByID.php",
    type: "POST",
    datatype: "json",
    data: {
      // Retrieve the data-id attribute from the calling button
      id: $(e.relatedTarget).attr("data-id") 
    },
    success: function (result) {
      var resultCode = result.status.code;

      if (resultCode == 200) {
        
        // Update the hidden input with the employee id so that
        // it can be referenced when the form is submitted

        $("#editPersonnelEmployeeID").val(result.data.personnel[0].id);

        $("#editPersonnelFirstName").val(result.data.personnel[0].firstName);
        $("#editPersonnelLastName").val(result.data.personnel[0].lastName);
        $("#editPersonnelJobTitle").val(result.data.personnel[0].jobTitle);
        $("#editPersonnelEmailAddress").val(result.data.personnel[0].email);
        $("#oldPersonnelEmailAddress").val(result.data.personnel[0].email);

        $("#editPersonnelDepartment").html("");

        $.each(result.data.department, function () {
          $("#editPersonnelDepartment").append(
            $("<option>", {
              value: this.id,
              text: this.name
            })
          );
        });

        $("#editPersonnelDepartment").val(result.data.personnel[0].departmentID);
        
      } else {
        $("#editPersonnelModal .modal-title").replaceWith(
          "Error retrieving data"
        );
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      $("#editPersonnelModal .modal-title").replaceWith(
        "Error retrieving data"
      );
    }
  });
});



//Edit personnel submit
$("#editPersonnelForm").on("submit", function (e) {

  e.preventDefault();

  const personID = $("#editPersonnelEmployeeID").val();
  const newFirstName = $("#editPersonnelFirstName").val();
  const newLastName = $("#editPersonnelLastName").val();
  const newJobTitle = $("#editPersonnelJobTitle").val();
  const oldEmail = $("#oldPersonnelEmailAddress").val();
  const newEmail = $("#editPersonnelEmailAddress").val();
  const newDept = $("#editPersonnelDepartment").val();

  $.ajax({
    url: './php/SearchAll.php',
    datatype: 'json',
    type: 'POST',
    data: {
      txt: newEmail
    },

    success: function(searchResult){

      //if there is no email being used or the email chosen is the same as the old email, then allow to submit      
      if(!searchResult.data.found.length || oldEmail == newEmail){

        $.ajax({
          url: './php/editPersonnel.php',
          datatype: 'json',
          type: 'POST',
          data:{
            id: personID,
            newFirstName: newFirstName,
            newLastName: newLastName,
            newJobTitle: newJobTitle,
            newEmail: newEmail,
            newDept: newDept
          },
      
          success: function(result){
            
      
            if(result.status.code == '200'){
      
              
            
              showSuccess(`Successfully edited ${newFirstName}'s details`);
      
            }
      
            
          },
      
          error: function(jqXHR, errorThrown, textStatus){
      
            showError('Failed to edit the chosen personnel');
      
          }
      
        });

      } else{
        //Two people with the same email address
        showError('Duplicate personnel detected, please choose a different email')
      }
    },

    error: function(jqXHR, errorThrown, textStatus){
     
    }
  })

  

  
  
});

/**
 * 
 * 
 * Delete personnel modal stuff
 * 
 * 
 */

$("#deletePersonnelModal").on("show.bs.modal", function (e) {
  
  $.ajax({
    url: "./php/getPersonnelByID.php",
    type: "POST",
    datatype: "json",
    data: {
      // Retrieve the data-id attribute from the calling button
      // see https://getbootstrap.com/docs/5.0/components/modal/#varying-modal-content
      // for the non-jQuery JavaScript alternative
      id: $(e.relatedTarget).attr("data-id") 
    },
    success: function (result) {
      
      var resultCode = result.status.code;

      if (resultCode == 200) {
       
        // Update the hidden input with the employee id so that
        // it can be referenced when the form is submitted

        $("#deletePersonnelEmployeeID").val(result.data.personnel[0].id);

        $("#deletePersonnelTitle").html("Delete personnel?");

        $('#delPersonnelBtn').show();
        $('#delPersonnelClose').html('NO')
        $('#delPersonnelBtn').html('YES')
        $("#delPersonnelMsg").html(`Are you sure you want to delete <span class="fw-bold">${result.data.personnel[0].firstName} ${result.data.personnel[0].lastName}?`);
        

      } else {
        $("#deletePersonnelTitle").html("Error retrieving data");

        $('#delPersonnelBtn').hide();
        $('#delPersonnelClose').html('CLOSE')

        $('#delPersonnelMsg').html(`Failed to delete ${result.data.personnel[0].firstName} ${result.data.personnel[0].lastName}`)
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      $("#deletePersonnelModal .modal-title").replaceWith(
        "Error retrieving data"
      );

      $('#delPersonnelBtn').hide();
      $('#delPersonnelClose').html('CLOSE')
      $('#delPersonnelMsg').html(`Failed to delete please try again`)
    }
  });
});


//Delete personnel submit handler
$('#deletePersonnelForm').on('submit', function(e){
  e.preventDefault();

  const personToDelete= $("#deletePersonnelEmployeeID").val();

  $.ajax({
    url: './php/deletePersonnelByID.php',
    datatype: 'json',
    type: 'POST',
    data:{
      id: personToDelete
    },

    success: function(result){
      
      if(result.status.code == '200'){
        
        refreshPersonnel();
        showSuccess('Successfully deleted')
       
      }
      
    },

    error: function(jqXHR, errorThrown, textStatus){
      
      showError('Error deleting personnel')

    }

  })


});

/**
 * 
 * 
 * PERSONNEL RELATED END
 * 
 * 
 */



/**
 * 
 * 
 * DEPARTMENT RELATED START
 * 
 * 
 */



//Get all departments on click  
$("#departmentsBtn").on('click', refreshDepartments());

$('#addDepartmentModal').on('hidden.bs.modal', function(){
  $('#addDepartmentName').val('')
  $('#addDepartmentLocation').val('')
});

//Handle add department submit
$('#addDepartmentForm').on('submit', function(e){
  e.preventDefault();

  const deptName = $('#addDepartmentName').val();
  const deptLocID = $('#addDepartmentLocation').val();

   
    $.ajax({
      url: './php/SearchAll.php',
      datatype: 'json',
      type: 'POST',
      data: {
        txt: deptName
      },

      success: function(result){

        if (result.status.code == '200'){

          //Check if there is a result, because there shouldn't be a match
          //And if there is a match don't continue

          if(!result.data.found.length){

            $.ajax({
              url: './php/insertDepartment.php',
              datatype: 'json',
              type: 'POST',
              data: {
                name: deptName,
                locationID: deptLocID
              }, 
          
              success: function(result){
          
                if(result.status.code == '200'){
          
                  refreshDepartments();
          
                  showSuccess(`${deptName} has successfully been added`);
                }
                
              },
          
              error: function(jqXHR, errorThrown, textStatus){
                
                showError(`There was an error adding your department, try again`)
              }
          
            });
            
          } else{

            //The result returned something, so there are duplicates.
            
            showError('That name is taken, please try another')
          }
        }
      },

      error: function(jqXHR, errorThrown, textStatus){
       
      }
    })
});

//Handle department add end



//HANDLE EDIT

//handle edit department modal show

$('#editDepartmentModal').on('show.bs.modal', function(e){
  //Get the data for department thats clicked

  populateLocationDropdown('#newDeptLocation');

  $.ajax({
    url: './php/getDepartmentByID.php',
    datatype: 'json',
    type: 'POST',
    data: {
      id: $(e.relatedTarget).attr("data-id")
    },

    success: function(result){
      
      if (result.status.code = '200'){
        
        //update hidden id input with value for later when submitted
        $('#editDepartmentID').val(result.data[0].id)

        $('#newDeptName').val(result.data[0].name);
        $('#newDeptLocation').val(result.data[0].locationID);

      }

    },

    error: function(jqXHR, errorThrown, textStatus){
      showError('Error fetching data for this department')
    }

  })
});
//edit modal show handling end


//edit Department Submit handling
$('#editDepartmentForm').on('submit', function(e){

  e.preventDefault();

  //Get id from hidden input above and the rest
  const newName = $('#newDeptName').val();
  const locationID = $('#newDeptLocation').val();
  const id = $('#editDepartmentID').val();

  $.ajax({
    url: './php/editDepartmentByID.php',
    datatype: 'json',
    type: 'POST',
    data: {
      newName: newName,
      locationID: locationID,
      id: id
    },

    success: function(result){
      if (result.status.code = '200'){

        refreshDepartments();
        showSuccess(`Successfully edited ${newName}`);

      }
      
      
    },

    error: function(jqXHR, errorThrown, textStatus){
      showError('Failed to edit, please try again');
    }
  })

});

//edit department submit done

//DELETE DEPARTMENT

 


//Handle delete department submit

$('#deleteDepartmentForm').on('submit', function(e){
  e.preventDefault();

  const id = $('#deleteDepartmentID').val()

    $.ajax({
      url: './php/deleteDepartmentByID.php',
      datatype: 'json',
      type: 'POST',
      data: {
        id: id
      },
  
      success: function(result){
  
        if (result.status.code = '200'){
  
          refreshDepartments();
          showSuccess(`Successfully deleted`);
  
        }
      
      },
  
      error: function(jqXHR, errorThrown, textStatus){
  
        showError('There was an error deleting that department');
  
      }
    })
})





/**
 * 
 * 
 * Location related stuff
 * 
 * 
*/

//Get all locations on click
$("#locationsBtn").on('click', refreshLocations());

$('#addLocationModal').on('hidden.bs.modal', function(){
  $('#addLocationName').val('');
})

//Add location submit
$('#addLocationForm').on('submit', function(e){

  e.preventDefault();

  const nameToAdd = $('#addLocationName').val();

  $.ajax({
    url: './php/SearchAll.php',
    datatype: 'json',
    type: 'POST',
    data: {
      txt: nameToAdd
    },

    success: function(searchResult){

      if (!searchResult.data.found.length){
        //No locations found by that text so call ajax to add the location

        $.ajax({
          url: './php/insertLocation.php',
          datatype: 'json',
          type: 'POST',
          data: {
            name: nameToAdd
          },

          success: function(locationAddResult){
            
            if(locationAddResult.status.code = '200'){
              
              refreshLocations();

              showSuccess(`Successfully added ${nameToAdd}`);

            }

          },

          error: function(jqXHR, errorThrown, textStatus){
            
            showError('Failed to add location')

          }
        })

      } else{
        

        //Location exists so show error
        showError('That location already exists, please try another name')
        
      }
    },

    error: function(jqXHR, errorThrown, textStatus){
      
    }
  })

});


// EDIT LOCATION MODAL

//When location modal is shown, set input to whatever the location name is
$('#editLocationModal').on('show.bs.modal', function(e){

  $.ajax({
    url: './php/getLocationByID.php',
    datatype: 'json',
    type: 'POST',
    data: {
      id: $(e.relatedTarget).attr("data-id")
    },

    success: function(location){

      if (location.status.code == '200'){


        //Update hidden ID value for later
        $('#editLocationID').val(location.data[0].id);

        //Update the blocked out input box with old name
        $('#oldLocationName').val(location.data[0].name);
        $('#newLocationName').val('');

      }

    },

    error: function(jqXHR, textStatus, errorThrown){
      
      showError("Couldn't load info about that location, please try again")
    }
  })
});


//Edit location submit
$('#editLocationForm').on('submit', function(e){

  e.preventDefault();

  const newName = $('#newLocationName').val();
  const id = $('#editLocationID').val()

  $.ajax({
    url: './php/SearchAll.php',
    datatype: 'json',
    type: 'POST',
    data: {
      txt: newName
    },

    success: function(searchResult){

      if (!searchResult.data.found.length){
        //Then there's nothing that matches that location name so carry on
        $.ajax({
          url: './php/editLocationByID.php',
          datatype: 'json',
          type: 'POST',
          data:{
            newName: newName,
            id: id
          },
      
          success: function(result){
      
            if(result.status.code == '200'){
      
              refreshLocations();
      
              showSuccess(`Successfully changed to ${newName}`);
      
            }
      
          },
      
          error: function(jqXHR, errorThrown, textStatus){
           
            showError('Failed to change the location data');
          }
        })
      } else{

        //Result was found so
        showError('That location name is already being used')

      }
    },

    error: function(jqXHR, errorThrown, textStatus){
  
    }

  })

});


//DELETE LOCATION MODAL 
$('#deleteLocationModal').on('show.bs.modal', function(e){

  const id = $(e.relatedTarget).attr('data-id');


  //get correct location ID for chosen location and update hidden input
  $.ajax({
    url: './php/getLocationByID.php',
    datatype: 'json',
    type: 'POST',
    data: {
      id: id
    },

    success: function(location){

      if (location.status.code == 200){

        //Update hidden ID value
        $('#deleteLocationID').val(location.data[0].id);

        //CHECK LOCATION START
        $.ajax({
          url: './php/checkLocation.php',
          datatype: 'json',
          type: 'POST',
          data:{
            locationID: id
          },

          success: function(result){
            
            if (result.status.code = 200){

              if(result.data[0].count > 0){

                $('#delLocCloseBtn').text('CANCEL');

                $('#deleteLocBtn').hide();
                
                $('#deleteLocTitle').text('Failed to delete')

                $('#deleteLocMsg').html(`              
                
                  You cannot remove the entry for <span class="fw-bold">${location.data[0].name}</span> because it has <span class="fw-bold">${result.data[0].count}</span> departments assigned to it.

                `)

              } else if(result.data[0].count == 0){

                $('#delLocCloseBtn').text('NO');

                $('#deleteLocBtn').show();

                $('#deleteLocTitle').text('Delete location?')

                $('#deleteLocMsg').html(`Are you sure you want to delete <span class="fw-bold">${location.data[0].name}</span>?`)

              }

            } else{
              showError(`Error retrieving data for ${location.data[0].name}`);
            }

          },

          error: function(jqXHR){

          }
        })
        //CHECK LOCATION END

      }

    },

    error: function(jqXHR, textStatus, errorThrown){
      
      showError("Failed to fetch the data for that location, please try again");

    }
  })
});


//Delete location submit handler
$('#deleteLocationForm').on('submit', function(e){

  e.preventDefault();

  const id = $('#deleteLocationID').val();

  $.ajax({
    url: './php/checkLocation.php',
    datatype: 'json',
    type: 'POST',
    data: {
      locationID: id
    },

    success: function(locCheckRes){

      if(locCheckRes.status.code == '200'){

        //The location is being refrenced elsewhere if the count is more than 0, so don't let them delete it
        if(locCheckRes.data[0].count > 0){

          showInfo('That location is being refrenced elsewhere, you cannot delete it')

        } else {

          // Count is 0, so location is not refrenced, continue to delete
          $.ajax({
            url: './php/deleteLocationByID.php',
            datatype: 'json',
            type: 'POST',
            data: {
              id: id
            },
        
            success: function(result){
        
              if (result.status.code = '200'){
        
                refreshLocations();
        
                showSuccess('Successfully deleted')
        
              }
        
            },
        
            error: function(jqXHR, errorThrown, textStatus){              
              showError('Failed to delete that location')
            }
          })
        }
      }

    },

    error: function(jqXHR, errorThrown, textStatus){
      showError('Failed to check location references')
    }
  })
  //Location check end

})
//Delete location submit end










  
  
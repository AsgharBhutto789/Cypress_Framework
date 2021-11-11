import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeClinic_Patients
{
    patient_tab = '//span[text()="Patients"]'
    search_By_name_Feilds ='input[data-placeholder= "Search by MRN/Patient Name"]'
    detail_btn = '//span[text()="Details"]'
    edit_btn ='//span[text()=" Edit "]'
    gender_dd ='//*[@formcontrolname = "sex"]'
    gender_val='//span[text()="Male"]'
    lastName= 'input[formcontrolname = "lastName"]'
    firstName ='input[formcontrolname = "firstName"]'
    email = 'input[formcontrolname = "email"]'
    dob_dd = '//input[@data-placeholder="Date of Birth"]'
    dob_val = '//div[text()=" 10 "]'
    upload_btn = '//input[@type="file"]'



      search_Patient(searchName)
    {
    action.Enter(this.search_By_name_Feilds)
    action.wait()
    action.SetText(this.search_By_name_Feilds,searchName)
    action.wait()
    action.Enter(this.search_By_name_Feilds)
    action.wait()
    }

    detail()
    {
        action.ClickElementBy_Xpath(this.detail_btn)
        action.wait()
    }
  
    editPatientDetails(fName,lName,eemail)
    {
        action.ClickElementBy_Xpath(this.edit_btn)
        action.wait()
        action.SelectDropDownValueWithXpath(this.gender_dd,this.gender_val)
        action.wait()
        action.ClearText(this.firstName)
        action.wait()
        action.SetText(this.firstName, fName)
        action.wait()
        action.ClearText(this.lastName)
        action.SetText(this.lastName, lName)
        action.wait()
        action.ClearText(this.email)
        action.SetText(this.email, eemail)
        action.wait()
        action.SelectDropDownValueWithXpath(this.dob_dd,this.dob_val)
        action.wait()
        //action.ClickElementBy_Xpath(this.update_btn)

    }

    uploadDocument(fileName)
    {
        action.wait()
        action.AttachFile_By_Xpath(this.upload_btn,fileName) 
        action.wait()
    }
}
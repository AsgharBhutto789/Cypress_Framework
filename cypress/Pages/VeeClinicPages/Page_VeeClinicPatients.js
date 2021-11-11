import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeClinic_Patients
{
    patient_tab = '//span[text()="Patients"]'
    search_By_name_Feilds ='//input[@data-placeholder= "Search by MRN/Patient Name"]'
    detail_btn = '//span[text()="Details"]'
    edit_btn ='//span[text()=" Edit "]'
    gender_dd ='//*[@formcontrolname = "sex"]'
    gender_val='//span[text()="Male"]'
    lastName_field= '//input[@formcontrolname = "lastName"]'
    firstName_field ='//input[@formcontrolname = "firstName"]'
    email_fields = '//input[@formcontrolname = "email"]'
    dob_dd = '//input[@data-placeholder="Date of Birth"]'
    dob_val = '//div[text()=" 10 "]'
    upload_btn = '//input[@type="file"]'






    patient_module()
    {
    action.wait()
    action.ClickElementBy_Xpath(this.patient_tab)
    action.wait()
    }

    search_Patient(SearchName)
    {
    action.SetTextBy_Xpath(this.search_By_name_Feilds,SearchName)
    action.wait()
    }

    detail()
    {
        action.ClickElementBy_Xpath(this.detail_btn)
        action.wait()
    }
  
    formUpdate(FirstName,LastName,Email)
    {
        action.ClickElementBy_Xpath(this.edit_btn)
        action.wait()
        action.SelectDropDownValueWithXpath(this.gender_dd,this.gender_val)
        action.wait()
        action.ClearText_By_xpth(this.firstName_field,this.lastName_field,this.email_fields)
        action.wait()
        action.SetTextBy_Xpath(this.firstName_field, FirstName)
        action.wait()
        action.ClearText_By_xpth(this.lastName_field,this.email_fields)
        action.SetTextBy_Xpath(this.lastName_field, LastName)
        action.wait()
        action.ClearText_By_xpth(this.email_fields)
        action.SetTextBy_Xpath(this.email_fields, Email)
        action.wait()
        action.SelectDropDownValueWithXpath(this.dob_dd,this.dob_val)
        action.wait()
        //action.ClickElementBy_Xpath(this.update_btn)

    }

    upload_document(fileName)
    {
        action.wait()
        action.AttachFile(this.upload_btn,fileName) 
    }
}
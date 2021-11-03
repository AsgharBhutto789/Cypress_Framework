import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeClinic_QuickAppointment
{
    quickAppointment_btn = '//*[contains(text(), "Quick Appointment ")]'
    clickPartnerSite_DD = '//span[contains(text(), "Select Partner Site")]'
    sHospital   = '//span[contains(text(), " AAH Hospital ")]'
    clickFacility_dd = '//span[contains(text(), "Select Facility")]'
    sFacility = '//span[contains(text(), " AA Facility")]'
    clickSpeciality_DD = '//span[contains(text(), "Select Specialty ")]'
    sSpeciality = '//span[contains(text(), " Behavioral Health/Psychiatry ")]'
    clickSpecialist_DD = '//span[contains(text(), "Select Specialist *")]'
    sSpecialist = '//span[contains(text(), " Asghar Bhutto ")]'
    click_ccode = '//span[@class= "country-selector-flag flag US"]'
    sccode = '//div[@class= "flag PK"]'
    firstName_feild = '//input[@formcontrolname= "firstName"]'
    lastName_feild = '//input[@formcontrolname= "lastName"]'
    phoneNum_feild = '//input[@type= "tel"]'
    Email_feild = '//input[@formcontrolname= "email"]'   
    reason_feild = '//textarea[@formcontrolname= "reason"]'
    create_btn = '//span[contains(text(), " Create ")]'
    deletepatientList =  '//td[text()=" '
    spacing = ' '
    deletepatientList1=  ' "]//following::button[1]'
    confirm_delete ='//span[contains(text(),"Yes")]'
    uploadpatientList =  '//td[text()=" '
    uploadpatientList1=  ' "]//following::button[2]//span//input[@type="file"]'
    viewDocumentList =  '//td[text()=" '
    viewDocumentList1=  ' "]//following::button[3]'

    

    quickAppointment()
    {
        action.ClickElementBy_Xpath(this.quickAppointment_btn)
        action.wait()
      }


    quickAppointmentSchedule()
    {
    action.SelectmultipleForceDropDownValueWithXpath(this.clickPartnerSite_DD, this.sHospital)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.clickFacility_dd, this.sFacility)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.clickSpeciality_DD, this.sSpeciality)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.clickSpecialist_DD, this.sSpecialist)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.click_ccode, this.sccode)
    action.wait()
    }
// function for quick Appointment  
    insertFormDetails(FirstName,LastName,MNum,Email,Reason)
    {
        action.SetTextBy_Xpath(this.firstName_feild,FirstName)
        action.wait()
        action.SetTextBy_Xpath(this.lastName_feild,LastName)
        action.wait()
        action.SetTextBy_Xpath(this.phoneNum_feild,MNum)
        action.wait()
        action.SetTextBy_Xpath(this.Email_feild,Email)
        action.wait()
        action.SetTextBy_Xpath(this.reason_feild,Reason)
        action.wait()
        action.ClickElementBy_Xpath(this.create_btn)
        action.wait()
    }
    deletequickpatient(firstname2)
    {
      const patient = this.deletepatientList + firstname2+ this.deletepatientList1
      action.ClickElementBy_Xpath(patient)
      action.wait()
     action.ClickElementBy_Xpath(this.confirm_delete)
     }
     newSpace()
    {
        this.spacing
    }

    uploadquickpatient(firstname2,fileName)
    {
        const patient = this.uploadpatientList + firstname2+ this.uploadpatientList1
        action.AttachFile(patient,fileName) 
        action.wait()
        }
        viewDocument(firstname2)
        {
            const patient = this.viewDocumentList + firstname2+ this.viewDocumentList1
            action.ClickElementBy_Xpath(patient) 
            action.wait()
            }
}
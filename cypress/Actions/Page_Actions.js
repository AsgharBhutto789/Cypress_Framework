

      export class Action_Class{



      //function for hit enter
      Enter(locator){

      var elem= locator
      cy.get(elem).type('{enter}');
      
      }

      //function for click operation
      ClickElement(locator){

      var elem= locator
        cy.get(elem).click();

      }


      //function for click operation
      ClickSampleElement(locator){

      var elem= locator
      elem.click();

      }


      //function for click to Radio Button
      ClickRadioButton(locator){

      var elem= locator
      cy.get(elem).click();

      }

      //function for Forcefully enabled the element and Set Text
      ForceEnableAndSetText(locator, text){

      var elem= locator
      cy.get(elem).type({force: true}, text);

      }


      //function for Forcefully enabled the element
      ForceEnableElement(locator){

        var elem= locator
          cy.get(elem).click({force: true});

      }




      //function for Forcefully enabled the element
      ForceEnableElementBy_Xpath(locator){

      var elem= locator
      cy.xpath(elem).click({force: true});

      }


      //function for Inputting some text to textfields
      SetText(locator, value){

          let elem= locator
          cy.get(elem).type(value);

      }



      //function for checkbox click
      Checked(locator, value){

      let elem= locator
      cy.get(elem).check(value);

      }


      //function for dropdown click
      SelectDropDownValue(locator, value){

      let elem= locator
      cy.get(elem).select(value);

      }
      //function for dropdown click
      SelectDropDownValueWithXpath(locator, value){

      var elem= locator
      cy.xpath(elem).click(),cy.xpath(value).click()
      }

      //function for clearing the text field
      ClearText(locator){

      var elem= locator
      cy.get(elem).clear();

      }
      //function for clearing the text field by xpath
      ClearText_By_xpth(locator){

      var elem= locator
      cy.xpath(elem).clear();

      }
      //function for dropdown click
      SelectmultipleForceDropDownValueWithXpath(locator, value){

      var elem= locator
      cy.xpath(elem).click({ multiple: true, force: true }),cy.xpath(value).click({ multiple: true, force: true })
      }

      //function for clearing the text field
      ClearText(locator){

      var elem= locator
      cy.get(elem).clear();

      }


      //function for Inputting some text to textfields
      SetTextBy_Xpath(locator, value){

      let elem= locator
      cy.xpath(elem).type(value);

      }


      //function for getting the Text
      GetText(locator){

          var elem= locator
          cy.get(elem);
          

      }


      //function for getting the Text
      TabClick(locator){

      var elem= locator
      cy.get(elem).tab();


      }



      //function for getting the Text
      EnterAndSearch(locator, value){

      var elem= locator
      cy.get(elem).type(value).type('{enter}')


      }


      //function for Wait till 2sec
      wait(){

          cy.wait(3000);   
            
      }


      //function for Locate the element with Xpath and click on it
      locateby_xpath(locator, FilePath){

        //  cy.xpath().click   
          var elem= locator
          cy.xpath(elem).type(FilePath);
        }



      //function for Locate the element with Xpath and click on it
      ClickElementBy_Xpath(locator){

      //  cy.xpath().click   
      var elem= locator
      cy.xpath(elem).click();
      }

      AttachFile_By_Xpath(locator,fileName){

      //  cy.xpath().click   
      var elem= locator
      cy.xpath(elem).attachFile(fileName);
      //, {Type: 'input'}).trigger('file', {force: true},{encoding: 'utf-8'}
      }

      //function for Locate the element with Xpath and reduce duplication and click on it
      ClickLastElement(locator){

      //  cy.xpath().click   
      var elem= locator
      cy.xpath(elem).last().click();
      }


      //function for Verifying the Text should contains the text
      ShouldContains(locator, text)
      {

        let elem= locator
      cy.get(elem).should('contains',text)

      }

      //function for Verifying the Text should contains the text
      ShouldContains_byXpath(locator, text)
      {

      let elem= locator
      cy.xpath(elem).should('contains',text)

      }

      //Check Enabled element
      ShouldEnabled(locator)
      {

      let elem= locator
      cy.get(elem).should('not.be.disabled')

      }

      //Check Enabled element
      ShouldDisabled(locator)
      {

      let elem= locator
      cy.get(elem).should('be.disabled')

      }


      //function for Verifying the Text should have the text
      ShouldHave(locator, text)
      {

        let elem= locator
      cy.get(elem).should('have.text',text)
      }


      //function for Verifying the element should be visible in DOM
      ShouldVisible(locator)
      {

        let elem= locator
      cy.get(elem).should('be.visible')
                      
        }

        //function for Verifying the element should be visible in DOM
      ShouldVisible_byXpath(locator)
      {

        let elem= locator
      cy.xpath(elem).should('be.visible')
                      
        }


      //function for Verifying the value presence anywhere in table
      ShouldVisibleInTable(locator, tagname, text)
      {

      let elem= locator
      cy.get(elem).contains(tagname, text).should('be.visible')
                  
      }



      //function for Verifying the value presence anywhere in table
      ShouldVisibleInTable_ByXpath(locator, tagname, text)
      {

      let elem= locator
      cy.xpath(elem).contains(tagname, text).should('be.visible')
                  
      }

      //function for Verifying the count of rows presence anywhere in table using xpath
      ShouldVerifyCount_ByXpath(locator, tagname, text)
      {

      let elem= locator
      cy.xpath(elem).find(tagname).should('be.length', text)
                  
      }

      //function for Verifying the Text contains
      Contains(locator, text)
      {

      let elem= locator
      cy.get(elem).contains(text);
                  
      }

      //function for Verifying the Text contains
      Contains_byXpath(locator, text)
      {

      let elem= locator
      cy.xpath(elem).contains(text);
                  
      }

      //function for Verifying the element should be visible in DOM
      ShouldNotVisible(locator)
      {

      let elem= locator
      cy.xpath(elem).should('not.be.visible')
                  
      }


      //function for Verifying the Text should contains the text, and the element should be visible in DOM
      ShouldVisibleAndContains(locator, text)
        {

        let elem= locator
        cy.get(elem).should('be.visible').and('contains',text)
                      
        }


      //function for click element that contains the text, and the element should be visible in DOM
      ClickElement_ByContainsText(locator, text)
      {

      let elem= locator
      cy.get(elem).contains(text).click()
                  
      }


      //function for Verifying the Text must be equal to the expected text
      ExpectEqual(locator, text)
      {

      let elem= locator
      cy.get(elem).then((el)=>{

      expect(el.text()).equal(text)
      })
                        
      }
      //function for Verifying the Text must be equal to the expected xpath
      ExpectEqual_byXpath(locator, text)
      {

      let elem= locator
      cy.xpath(elem).then((el)=>{

      expect(el.text()).equal(text)
      })
                    
      }

      //function for Verifying the element must be visible using expect assertion
      ExpectVisible(locator)
      {

      let elem= locator
      cy.get(elem).then((el)=>{

      expect(el).to.be.visible
      })
                    
      }


      //function for Verifying the Text must be equal to the expected text, and the element must be visible using expect assertion
      ExpectVisibleAndEqual(locator, text)
      {

      let elem= locator
      cy.get(elem).then((el)=>{
        
      expect(el).to.be.visible
      expect(el.text()).equal(text)

      })
                        
                            
              }
      //function for getting the Text
      ClickonFirstName(locator, value){

      var elem= locator
      cy.xpath(elem).eq(1).type(value)


      }

      //function for getting the Text
      VerifyUrlChange(value){

      // var elem= locator
      cy.location().should((loc)=> {
      expect(loc.hash).to.eq(value)


      })
      }
      }
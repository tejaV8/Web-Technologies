<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:template match="/">

    <html>
      <head>
        <title>Book Information</title>

        <style>
        body {
            font-family: Arial;
            background: lightblue;
            text-align: center;
        }

        h2 {
            color: darkblue;
        }

        table {
            width: 90%;
            margin: auto;
            border-collapse: collapse;
            background: white;
        }

        th, td {
            border: 1px solid black;
            padding: 10px;
        }

        th {
            background: grey;
            color: white;
        }

        .author {
            color: red;
            font-weight: bold;
            text-transform: uppercase;
        }
    </style>
      </head>

      <body>

        <h2>BOOK INFORMATION</h2>

        <table>
          <tr>
            <th>Title</th>
            <th>Author Name</th>
            <th>ISBN Number</th>
            <th>Publisher Name</th>
            <th>Edition</th>
            <th>Price</th>
          </tr>

          <xsl:for-each select="bookstore/book">
            <tr>
              <td>
                <xsl:value-of select="title" />
              </td>
              <td class="author">
                <xsl:value-of select="author" />
              </td>
              <td>
                <xsl:value-of select="isbn" />
              </td>
              <td>
                <xsl:value-of select="publisher" />
              </td>
              <td>
                <xsl:value-of select="edition" />
              </td>
              <td>
                <xsl:value-of select="price" />
              </td>
            </tr>
          </xsl:for-each>
        </table>

      </body>
    </html>

  </xsl:template>
</xsl:stylesheet>

<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:template match="/">

        <html>
            <head>
                <title>Motorbike Catalog</title>

                <style>
        body {
            font-family: Arial;
            background: #f2f4f8;
        }

        h2 { text-align: center; }

        table {
            width: 95%;
            margin: auto;
            border-collapse: collapse;
            background: white;
        }

        th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: center;
        }

        th, header, footer {
            background: #172554;
            color: white;
        }

        header, footer {
            text-align: center;
            padding: 10px;
        }

        tr:nth-child(even) {
            background: #eaf0ff;
        }
    </style>
            </head>

            <body>

                <header>
                    <h1>Motorbike Catalog</h1>
                    <p>Motorbike Details and Specifications</p>
                </header>

                <h2>Available Motorbikes</h2>

                <table>
                    <tr>
                        <th>Make</th>
                        <th>Model</th>
                        <th>Year</th>
                        <th>ID</th>
                        <th>Engine Number</th>
                        <th>Cylinders</th>
                        <th>Fuel</th>
                        <th>Chassis Number</th>
                        <th>Disc Brakes</th>
                        <th>Auto Start</th>
                        <th>Radio</th>
                    </tr>

                    <xsl:for-each select="catalog/motorbike">
                        <tr>
                            <td>
                                <xsl:value-of select="make" />
                            </td>
                            <td>
                                <xsl:value-of select="model" />
                            </td>
                            <td>
                                <xsl:value-of select="year" />
                            </td>
                            <td>
                                <xsl:value-of select="id" />
                            </td>
                            <td>
                                <xsl:value-of select="engine/engine_number" />
                            </td>
                            <td>
                                <xsl:value-of select="engine/number_of_cylinders" />
                            </td>
                            <td>
                                <xsl:value-of select="engine/type_of_fuel" />
                            </td>
                            <td>
                                <xsl:value-of select="chassis_number" />
                            </td>
                            <td>
                                <xsl:value-of select="accessories/@disc_brakes" />
                            </td>
                            <td>
                                <xsl:value-of select="accessories/@auto_start" />
                            </td>
                            <td>
                                <xsl:value-of select="accessories/@radio" />
                            </td>
                        </tr>
                    </xsl:for-each>
                </table>

                <footer>Motorbike Catalog | 2026</footer>

            </body>
        </html>

    </xsl:template>
</xsl:stylesheet>
